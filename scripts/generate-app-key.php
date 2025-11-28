<?php

/**
 * Generate Laravel APP_KEY
 * 
 * This script generates a base64 encoded 32-byte random key
 * that can be used as Laravel's APP_KEY in the .env file.
 * 
 * Usage: php scripts/generate-app-key.php
 */

function generateAppKey() {
    $key = base64_encode(random_bytes(32));
    return "base64:{$key}";
}

$appKey = generateAppKey();

echo "\n";
echo "===========================================\n";
echo "Laravel Application Key Generator\n";
echo "===========================================\n";
echo "\n";
echo "Your new APP_KEY:\n";
echo "\n";
echo $appKey;
echo "\n\n";
echo "Instructions:\n";
echo "1. Copy the key above\n";
echo "2. Open your .env file\n";
echo "3. Find the line: APP_KEY=\n";
echo "4. Replace it with: APP_KEY={$appKey}\n";
echo "5. Save the .env file\n";
echo "6. Restart your Laravel application\n";
echo "\n";
echo "===========================================\n";
echo "\n";
