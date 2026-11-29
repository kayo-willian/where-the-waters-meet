# Privacidade

[English](../PRIVACY.md)

A aplicação local atual não possui contas, integração de análise de uso nem servidor de aplicação próprio. O diagnóstico gráfico é calculado e exibido no navegador e não é transmitido intencionalmente pelo projeto. A preferência de idioma é guardada em localStorage sob a chave `where-the-waters-meet.language`. Limpar os dados do site no navegador remove essa preferência.

O navegador consulta blocos cartográficos diretamente no OpenStreetMap. O serviço pode receber endereço IP, cabeçalhos, informações de referência e coordenadas dos blocos, que revelam a área aproximada visualizada. O cache segue os cabeçalhos HTTP. Consulte a [política de privacidade da OSMF](https://osmfoundation.org/wiki/Privacy_Policy) e a [política dos blocos](https://operations.osmfoundation.org/policies/tiles/).

Ao ativar o terreno 3D experimental, o navegador também consulta blocos de elevação da AWS/Mapzen, expondo informações semelhantes de rede e coordenadas dos blocos. Os dados opcionais locais de água e satélite são servidos pelo servidor de desenvolvimento ou prévia em loopback e não são enviados intencionalmente pela aplicação.

Links externos seguem as políticas de seus provedores. O projeto não solicita a geolocalização do dispositivo. Uma futura hospedagem pública poderá acrescentar registros do provedor e exigir atualização deste documento.

Evite incluir credenciais, informações pessoais ou locais privados precisos em relatos públicos de erros.
