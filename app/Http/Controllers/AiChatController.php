<?php

namespace App\Http\Controllers;

use App\Models\AiChatSession;
use App\Models\AiChatMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;

class AiChatController extends Controller
{
    public function createSession(Request $request)
    {
        $user = Auth::user();

        $session = AiChatSession::create([
            'user_id' => $user->id,
            'title' => 'Новый чат',
        ]);

        return response()->json(['session_id' => $session->id]);
    }

    public function sendMessage(Request $request)
    {
        $user = Auth::user();

        $request->validate([
            'session_id' => 'required|exists:ai_chat_sessions,id',
            'message' => 'required|string',
            'strategy' => 'nullable|in:careful,fast,long_term',
        ]);

        $session = AiChatSession::findOrFail($request->session_id);

        if ($session->user_id !== $user->id) {
            return response()->json(['error' => 'Доступ запрещен'], 403);
        }

        // Save user message
        AiChatMessage::create([
            'session_id' => $session->id,
            'role' => 'user',
            'content' => $request->message,
        ]);

        // Get AI response (simplified - you would integrate with actual AI API)
        $aiResponse = $this->getAiResponse($request->message, $request->strategy);

        // Save AI response
        AiChatMessage::create([
            'session_id' => $session->id,
            'role' => 'assistant',
            'content' => $aiResponse,
        ]);

        // Update session title if it's the first message
        if ($session->messages()->count() === 2) {
            $session->update(['title' => substr($request->message, 0, 50)]);
        }

        return response()->json([
            'response' => $aiResponse,
        ]);
    }

    private function getAiResponse($message, $strategy = null)
    {
        $systemPrompt = "Вы финансовый консультант, специализирующийся на инвестициях. ";
        
        if ($strategy === 'careful') {
            $systemPrompt .= "Давайте осторожные, консервативные рекомендации с минимальным риском.";
        } elseif ($strategy === 'fast') {
            $systemPrompt .= "Давайте рекомендации для быстрых инвестиций с умеренным риском.";
        } elseif ($strategy === 'long_term') {
            $systemPrompt .= "Давайте рекомендации для долгосрочных инвестиций.";
        }

        try {
            $openaiConfig = config('services.openai');

            // Check if API key exists
            if (empty($openaiConfig['api_key'])) {
                return "Ошибка: API ключ OpenAI не настроен. Пожалуйста, добавьте OPENAI_API_KEY в .env файл.";
            }

            $baseUrl = rtrim($openaiConfig['base_url'] ?? 'https://api.openai.com', '/');
            $proxy = $openaiConfig['proxy'] ?? null;
            $timeout = (int) ($openaiConfig['timeout'] ?? 30);
            $model = $openaiConfig['model'] ?? 'gpt-3.5-turbo';

            $httpOptions = [
                'timeout' => $timeout,
            ];

            if ($proxy) {
                if (filter_var($proxy, FILTER_VALIDATE_URL)) {
                    // Treat proxy as alternative base URL (reverse proxy)
                    $baseUrl = rtrim($proxy, '/');
                } else {
                    // Treat proxy as HTTP proxy host:port string
                    $httpOptions['proxy'] = $proxy;
                }
            }

            $response = Http::withoutVerifying()
                ->withOptions($httpOptions)
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $openaiConfig['api_key'],
                    'Content-Type' => 'application/json',
                ])
                ->post($baseUrl . '/v1/chat/completions', [
                    'model' => $model,
                    'messages' => [
                        ['role' => 'system', 'content' => $systemPrompt],
                        ['role' => 'user', 'content' => $message],
                    ],
                    'max_tokens' => 500,
                    'temperature' => 0.7,
                ]);

            if ($response->failed()) {
                $errorBody = $response->json();
                if (isset($errorBody['error']['code']) && $errorBody['error']['code'] === 'unsupported_country_region_territory') {
                    return "К сожалению, OpenAI API недоступен в вашем регионе. Пожалуйста, настройте прокси-сервер. Добавьте OPENAI_PROXY в .env файл (например: OPENAI_PROXY=https://api.openai-proxy.com). Вы можете использовать https://github.com/rxliuli/llm-api-proxy для настройки прокси.";
                }
                return "Ошибка при обращении к OpenAI API: " . $response->body();
            }

            return $response->json()['choices'][0]['message']['content'] ?? "Нет ответа от API.";
        } catch (\Exception $e) {
            return 'Извините, произошла ошибка при обработке вашего запроса: ' . $e->getMessage();
        }
    }

    public function getSessions()
    {
        $user = Auth::user();
        
        $sessions = AiChatSession::where('user_id', $user->id)
            ->with('messages')
            ->orderBy('updated_at', 'desc')
            ->get();

        return response()->json($sessions);
    }

    public function getSession($id)
    {
        $user = Auth::user();
        
        $session = AiChatSession::with('messages')
            ->where('id', $id)
            ->where('user_id', $user->id)
            ->firstOrFail();

        return response()->json($session);
    }

    public function deleteSession($id)
    {
        $user = Auth::user();
        
        $session = AiChatSession::where('id', $id)
            ->where('user_id', $user->id)
            ->firstOrFail();

        $session->messages()->delete();
        $session->delete();

        return response()->json(['success' => true]);
    }
}
