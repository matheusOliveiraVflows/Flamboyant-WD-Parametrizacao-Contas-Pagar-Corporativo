function createDataset(fields, constraints, sortFields) {

    var newDataset = DatasetBuilder.newDataset();
    var dataSource = "/jdbc/FluigDS";
    var ic = new javax.naming.InitialContext();
    var ds = ic.lookup(dataSource);
    var created = false;

    var queryFilter = "";
    var sqlLimit = null;
    var shouldGroups = {};
        var selectFields = "";

    var baseTable = "ML001393";
    var targetTable = baseTable;

    function padLeft(value, width) {
        var s = value.toString();
        while (s.length < width) {
            s = "0" + s;
        }
        return s;
    }

    if (fields != null && fields.length > 0) {
        for (var f = 0; f < fields.length; f++) {
            selectFields += fields[f]+"";
            if (f < fields.length - 1) {
                selectFields += ", ";
            }
        }
    } else {
        selectFields = "*";
    }

    if (constraints != null) {
        for (var i = 0; i < constraints.length; i++) 
        {
                        var constraintName = constraints[i].fieldName + "";
            var lowerName = constraintName.toLowerCase();

            if (lowerName.indexOf("metadata") !== -1) {
                continue;
            }

            if (lowerName === "sqllimit") {
                sqlLimit = constraints[i].initialValue + "";
                continue;
            }

            if (lowerName === "tablename") {
                var match = baseTable.match(/(\D*)(\d+)$/);
                if (match && match.length >= 3) {
                    var prefix = match[1];
                    var num = match[2];
                    var nextNum = padLeft((parseInt(num, 10) + 1), num.length);
                    targetTable = prefix + nextNum;
                }
                continue;
            }

            var constraintValue = constraints[i].initialValue + "";
            var finalValue = constraints[i].finalValue + "";
            var constraintType = constraints[i].constraintType;
            var likeSearch = constraints[i].likeSearch;

            var hasRange = finalValue && finalValue !== "" && finalValue !== constraintValue;
            var safeValue = constraintValue.replace(/%/g, ""); 
            var safeFinal = finalValue.replace(/%/g, "");

            switch (constraintType) {
                case ConstraintType.MUST:
                    if (hasRange) {
                        queryFilter += " AND " + constraintName + " BETWEEN '" + constraintValue + "' AND '" + finalValue + "' ";
                    } else if (likeSearch) {
                        queryFilter += " AND " + constraintName + " LIKE '%" + safeValue + "%' ";
                    } else {
                        queryFilter += " AND " + constraintName + " = '" + constraintValue + "' ";
                    }
                    break;
                case ConstraintType.MUST_NOT:
                    if (hasRange) {
                        queryFilter += " AND " + constraintName + " NOT BETWEEN '" + constraintValue + "' AND '" + finalValue + "' ";
                    } else if (likeSearch) {
                        queryFilter += " AND " + constraintName + " NOT LIKE '%" + safeValue + "%' ";
                    } else {
                        queryFilter += " AND " + constraintName + " <> '" + constraintValue + "' ";
                    }
                    break;
                case ConstraintType.SHOULD:
                    if (!shouldGroups[constraintName]) {
                        shouldGroups[constraintName] = [];
                    }
                    if (hasRange) {
                        shouldGroups[constraintName].push(constraintName + " BETWEEN '" + constraintValue + "' AND '" + finalValue + "' ");
                    } else if (likeSearch) {
                        shouldGroups[constraintName].push(constraintName + " LIKE '%" + safeValue + "%' ");
                    } else {
                        shouldGroups[constraintName].push(constraintName + " = '" + constraintValue + "' ");
                    }
                    break;
            }
        }

        for (var field in shouldGroups) {
            if (shouldGroups.hasOwnProperty(field)) {
                queryFilter += " AND (" + shouldGroups[field].join(" OR ") + ") ";
            }
        }
    }

    if (sortFields != null && sortFields.length > 0) {
        queryFilter += " ORDER BY ";    
        for (var s = 0; s < sortFields.length; s++) {
            var sorting = sortFields[s]
            var field = sorting.indexOf(";") >= 0 ? sorting.split(";")[0] : sorting.split(" ")[0];
            var direction = sorting.indexOf(";") >= 0 ? sorting.split(";")[1] : (sorting.split(" ")[1] || "ASC");
            queryFilter += field + " " + direction;
            if (s < sortFields.length - 1) {
                queryFilter += ", "
            }
        }
    }

    var topClause = "";
    if (sqlLimit != null && sqlLimit !== "") {
        var sqlLimitNumber = parseInt(sqlLimit, 10);
        if (!isNaN(sqlLimitNumber) && sqlLimitNumber > 0) {
            topClause = "TOP " + sqlLimitNumber + " ";
        }
    }

   var myQuery = 
       "SELECT " + topClause + selectFields + " " +
    "FROM " + targetTable + " AS PRINCIPAL " +
    "INNER JOIN DOCUMENTO AS DOC "+
    "    ON PRINCIPAL.documentid = DOC.NR_DOCUMENTO "+
    "   AND PRINCIPAL.version = DOC.NR_VERSAO "+
    "WHERE DOC.VERSAO_ATIVA = 1 " 
    + queryFilter;

    try {
        var conn = ds.getConnection();
        var stmt = conn.createStatement();
        var rs = stmt.executeQuery(myQuery);
        var columnCount = rs.getMetaData().getColumnCount();
        while (rs.next()) {
            if (!created) {
                for (var i = 1; i <= columnCount; i++) {
                    newDataset.addColumn(rs.getMetaData().getColumnName(i));
                }
                created = true;
            }
            var Arr = new Array();
            for (var i = 1; i <= columnCount; i++) {
                var obj = rs.getObject(rs.getMetaData().getColumnName(i));
                if (null != obj) {
                    Arr[i - 1] = obj.toString();
                } else {
                    Arr[i - 1] = "null";
                }
            }
            newDataset.addRow(Arr);
        }
    } catch (e) {
        log.error("$$DEBUG DSCadastrodeGerencia-SPP ERRO:" + e.message);
    } finally {
        if (stmt != null) {
            stmt.close();
        }
        if (conn != null) {
            conn.close();
        }
    }
    return newDataset;
}



