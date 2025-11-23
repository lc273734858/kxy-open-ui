     const data=
        {
            "filePath": "admin-server/src/main/java/com/mxtf/admin/module/stock_broker/dto/StockBrokerRequest.java",
            "code": "package com.mxtf.admin.module.stock_broker.dto;\nimport lombok.Data;\nimport lombok.EqualsAndHashCode;\n\nimport jakarta.validation.constraints.NotEmpty;\nimport jakarta.validation.constraints.NotNull;\nimport com.mxtf.admin.config.auth.dto.BaseParams;\nimport java.math.BigDecimal;\nimport java.util.Date;\n\n/**\n * <p>\n * 券商 Service request\n * </p>\n *\n * @author johnliu <1242108463@qq.com>\n * @since 2025-09-04\n */\n\n@Data\n@EqualsAndHashCode(callSuper=false)\npublic class StockBrokerRequest extends BaseParams  {\n        \n        // 券商名称\n        private String brokerName;\n\n        // 股票代码\n        private String stockCode;\n\n        // 市值(亿元)\n        @NotNull(message = \"{stock_broker.market_value-null}\")\n        private BigDecimal marketValue;\n\n        // 排序\n        @NotNull(message = \"{stock_broker.sort_order-null}\")\n        private Integer sortOrder;\n\n        // 对账单sheet_index\n        private Integer excelSheetIndex;\n\n        // 模板编号\n        private String templateId;\n\n}",
            "model": "w"
        }
    
    
    let paths = data.filePath.split('/')
    let fullPath = '' // 从头开始的路径，用于生成 id
    
if (paths[paths.length - 1].indexOf('.java') >= 0) {
  let newPaths = [];
  for (let i = 0; i < paths.length; i++) {
    let path = paths[i];
    if (path !== 'java') {
      newPaths.push(path);
      continue;
    }
    newPaths.push(path);
    // 特殊处理中间的 package，进行合并
    let tmp = '';
    while (i + 1 < paths.length) { // 修改条件，确保不会越界
      path = paths[i + 1];
      if (
        path === 'controller' ||
        path === 'convert' ||
        path === 'dal' ||
        path === 'enums' ||
        path === 'service' ||
        path === 'vo' ||
        path === 'mysql' ||
        path === 'dataobject'
      ) {
        break;
      }
      tmp = tmp ? tmp + '.' + path : path;
      i++;
    }
    if (tmp) {
      newPaths.push(tmp);
    }
  }
  paths = newPaths;
  console.log('paths', paths);
}