<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; background-color: #f5f5f5; margin: 0; padding: 20px; }
        .container { max-width: 500px; margin: 0 auto; background-color: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background-color: #2E7D32; padding: 25px; text-align: center; }
        .header h1 { color: #fff; margin: 0; font-size: 24px; }
        .body { padding: 30px; text-align: center; }
        .body p { color: #666; font-size: 15px; line-height: 1.6; }
        .code { font-size: 36px; font-weight: bold; color: #2E7D32; letter-spacing: 8px; margin: 25px 0; padding: 15px; background-color: #E8F5E9; border-radius: 10px; display: inline-block; }
        .info { font-size: 13px; color: #999; margin-top: 20px; }
        .footer { background-color: #f5f5f5; padding: 15px; text-align: center; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>SoNaMA</h1>
        </div>
        <div class="body">
            <p>Bonjour {{ $user->email }},</p>
            <p>Voici votre code de verification :</p>
            <div class="code">{{ $code }}</div>
            <p class="info">Ce code est valable pendant 10 minutes.<br>Ne partagez ce code avec personne.</p>
        </div>
        <div class="footer">
            <p>SoNaMA - Ouidah, Benin</p>
        </div>
    </div>
</body>
</html>