<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/catalogo">
    <html lang="es">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>Catálogo de Escenarios Salariales (XSLT)</title>
        <link rel="stylesheet" href="style.css"/>
      </head>
      <body style="background-color: #ffffff; min-height: auto;">
        <div class="grid-rangos">
          <xsl:for-each select="escenario">
            <article class="tarjeta-rango">
              <p class="ayuda-campo"><xsl:value-of select="categoria"/></p>
              <h3><xsl:value-of select="titulo"/></h3>
              <p class="neto-destacado"><strong>Referencia:</strong> <xsl:value-of select="salarioReferencial"/></p>
              <p><xsl:value-of select="resumen"/></p>
              <p class="nota-aviso"><strong>Utilidad:</strong> <xsl:value-of select="impacto"/></p>
            </article>
          </xsl:for-each>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>