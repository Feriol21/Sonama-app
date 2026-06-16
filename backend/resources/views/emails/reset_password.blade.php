<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #fff;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
            background-color: #2E7D32;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            color: #fff;
            margin: 0;
            font-size: 28px;
        }
        .drapeau {
            display: flex;
            height: 6px;
            margin-top: 10px;
        }
        .vert { background-color: #008751; flex: 1; }
        .jaune { background-color: #FCD116; flex: 1; }
        .rouge { background-color: #E8112D; flex: 1; }
        .body {
            padding: 35px 40px;
        }
        .body h2 {
            color: #333;
            font-size: 20px;
        }
        .body p {
            color: #666;
            font-size: 15px;
            line-height: 1.6;
        }
        .bouton {
            display: block;
            width: fit-content;
            margin: 25px auto;
            padding: 14px 35px;
            background-color: #2E7D32;
            color: #fff;
            text-decoration: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: bold;
        }
        .info {
            background-color: #f9f9f9;
            padding: 15px;
            border-radius: 8px;
            font-size: 13px;
            color: #999;
            margin-top: 20px;
        }
        .footer {
            background-color: #f5f5f5;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #999;
        }
    </style>
</head>
<body>
    <div class="container">

        <!-- En-tête -->
        <div class="header">
            <h1>SoNaMA</h1>
            <div class="drapeau">
                <div class="vert"></div>
                <div class="jaune"></div>
                <div class="rouge"></div>
            </div>
        </div>

        <!-- Corps -->
        <div class="body">
            <h2>Bonjour {{ $user->prenom }} {{ $user->nom }},</h2>

            <p>
                Vous avez demande la reinitialisation de votre mot de passe
                sur votre compte SoNaMA.
            </p>

            <p>
                Cliquez sur le bouton ci-dessous pour creer un nouveau mot de passe.
                Ce lien est valable pendant <strong>60 minutes</strong>.
            </p>

            <a href="{{ $lien }}" class="bouton">
                Reinitialiser mon mot de passe
            </a>

            <div class="info">
                <p style="margin:0">
                    Si vous n'avez pas demande cette reinitialisation,
                    ignorez cet email. Votre mot de passe ne sera pas modifie.
                </p>
            </div>
        </div>

        <!-- Pied de page -->
        <div class="footer">
            <p>SoNaMA - Ouidah, Benin</p>
            <p>contact@sonama.bj | www.sonama.bj</p>
        </div>

    </div>
</body>
</html>