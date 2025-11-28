<?php

namespace App\Http\Controllers;

use App\Models\Operation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Response;
use Inertia\Inertia;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use Throwable;

class OperationController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $operations = Operation::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('Operations', [
            'operations' => $operations,
        ]);
    }

    public function export()
    {
        if (!class_exists(Spreadsheet::class)) {
            return redirect()
                ->route('operations.index')
                ->with('error', 'Библиотека PhpSpreadsheet не установлена. Выполните "composer require phpoffice/phpspreadsheet" в корне проекта (для Windows включите расширение GD в php.ini).');
        }

        try {
            $user = Auth::user();
            $operations = Operation::where('user_id', $user->id)
                ->orderBy('created_at', 'desc')
                ->get();

            $filename = 'operations_' . date('Y-m-d') . '.xlsx';
            
            $spreadsheet = new Spreadsheet();
            $sheet = $spreadsheet->getActiveSheet();
            
            // Set headers
            $sheet->setCellValue('A1', 'Дата');
            $sheet->setCellValue('B1', 'Тип операции');
            $sheet->setCellValue('C1', 'Описание');
            $sheet->setCellValue('D1', 'Сумма');
            $sheet->setCellValue('E1', 'Статус');
            
            // Style headers
            $sheet->getStyle('A1:E1')->getFont()->setBold(true);
            
            // Add data
            $row = 2;
            foreach ($operations as $operation) {
                $sheet->setCellValue('A' . $row, $operation->created_at->format('d.m.Y H:i'));
                $sheet->setCellValue('B' . $row, $this->getOperationTypeName($operation->type));
                $sheet->setCellValue('C' . $row, $operation->description);
                $sheet->setCellValue('D' . $row, $operation->amount ? number_format($operation->amount, 2, '.', '') : '-');
                $sheet->setCellValue('E' . $row, $this->getStatusName($operation->status));
                $row++;
            }
            
            // Auto-size columns
            foreach (range('A', 'E') as $col) {
                $sheet->getColumnDimension($col)->setAutoSize(true);
            }
            
            // Generate file
            $writer = new Xlsx($spreadsheet);
            $temp_file = tempnam(sys_get_temp_dir(), 'excel');
            $writer->save($temp_file);
            $content = file_get_contents($temp_file);
            unlink($temp_file);
            
            return Response::make($content, 200, [
                'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'Content-Disposition' => "attachment; filename=\"{$filename}\"",
                'Cache-Control' => 'max-age=0',
            ]);
        } catch (Throwable $exception) {
            report($exception);

            return redirect()
                ->route('operations.index')
                ->with('error', 'Не удалось подготовить файл экспорта. Попробуйте позже.');
        }
    }

    private function getOperationTypeName($type)
    {
        $types = [
            'credit_application' => 'Заявка на кредит',
            'credit_card_application' => 'Заявка на кредитную карту',
            'credit_payment' => 'Платеж по кредиту',
            'card_payment' => 'Пополнение карты',
            'card_withdrawal' => 'Снятие с карты',
            'transfer' => 'Перевод',
            'topup' => 'Пополнение',
            'credit_transfer' => 'Перевод с кредита',
            'notification' => 'Уведомление',
        ];

        return $types[$type] ?? $type;
    }

    private function getStatusName($status)
    {
        $statuses = [
            'pending' => 'В обработке',
            'completed' => 'Завершено',
            'rejected' => 'Отклонено',
            'failed' => 'Ошибка',
        ];

        return $statuses[$status] ?? $status;
    }

    public function transfer(Request $request)
    {
        $user = Auth::user();

        $request->validate([
            'recipient_phone' => 'required|string',
            'amount' => 'required|numeric|min:1',
            'description' => 'nullable|string',
        ]);

        Operation::create([
            'user_id' => $user->id,
            'type' => 'transfer',
            'description' => $request->description ?? "Перевод на {$request->recipient_phone}",
            'amount' => $request->amount,
            'status' => 'completed',
            'metadata' => [
                'recipient_phone' => $request->recipient_phone,
            ],
        ]);

        return back()->with('success', 'Перевод успешно выполнен');
    }

    public function topup(Request $request)
    {
        $user = Auth::user();

        $request->validate([
            'amount' => 'required|numeric|min:1',
            'card_number' => 'required|string|size:16',
        ]);

        Operation::create([
            'user_id' => $user->id,
            'type' => 'topup',
            'description' => "Пополнение счета на сумму {$request->amount} рублей",
            'amount' => $request->amount,
            'status' => 'completed',
            'metadata' => [
                'card_number' => substr($request->card_number, 0, 4) . '********' . substr($request->card_number, -4),
            ],
        ]);

        return back()->with('success', 'Счет успешно пополнен');
    }
}
