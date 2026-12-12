<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>XML Sitemap - AirportLab 机场推荐博客</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
            margin: 0;
            padding: 32px 20px;
            background: #f6f8fa;
            color: #1f2328;
            line-height: 1.6;
          }
          .wrap {
            max-width: 960px;
            margin: 0 auto;
            background: #ffffff;
            border: 1px solid #d0d7de;
            border-radius: 10px;
            padding: 24px 28px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          }
          h1 {
            margin: 0 0 8px;
            font-size: 22px;
          }
          .desc {
            margin: 0 0 20px;
            color: #57606a;
            font-size: 14px;
          }
          .desc a {
            color: #0969da;
            text-decoration: none;
          }
          .desc a:hover {
            text-decoration: underline;
          }
          .count {
            display: inline-block;
            background: #ddf4ff;
            color: #0969da;
            padding: 2px 10px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 600;
            margin-bottom: 16px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
          }
          th, td {
            text-align: left;
            padding: 10px 12px;
            border-bottom: 1px solid #eaeef2;
          }
          th {
            background: #f6f8fa;
            color: #57606a;
            font-weight: 600;
          }
          tr:hover td {
            background: #f9fbfd;
          }
          td a {
            color: #0969da;
            text-decoration: none;
            word-break: break-all;
          }
          td a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>AirportLab XML 站点地图</h1>
          <p class="desc">
            供搜索引擎抓取的标准化 XML Sitemap。如需按栏目浏览，请访问
            <a href="/sitemap/">HTML 站点地图</a>
            或返回
            <a href="/">首页</a>。
          </p>

          <xsl:if test="sitemap:sitemapindex">
            <div class="count">
              子站点地图数量：<xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)" />
            </div>
            <table>
              <thead>
                <tr>
                  <th style="width: 60px;">#</th>
                  <th>子站点地图地址 (Sitemap)</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                  <tr>
                    <td><xsl:value-of select="position()" /></td>
                    <td>
                      <a href="{sitemap:loc}">
                        <xsl:value-of select="sitemap:loc" />
                      </a>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>

          <xsl:if test="sitemap:urlset">
            <div class="count">
              收录页面总数：<xsl:value-of select="count(sitemap:urlset/sitemap:url)" />
            </div>
            <table>
              <thead>
                <tr>
                  <th style="width: 60px;">#</th>
                  <th>页面地址 (URL)</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td><xsl:value-of select="position()" /></td>
                    <td>
                      <a href="{sitemap:loc}">
                        <xsl:value-of select="sitemap:loc" />
                      </a>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
