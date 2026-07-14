class Controller {
  constructor() {
    this._model = new Model(this);
    this._view = new View(this, this._model);

    this._initListener();
  }

  _initListener() {

    $("#btnNovoGrupo").on("click", event => {
      var that = this;
      var loading = FLUIGC.loading(window);
      loading.show();
      setTimeout(function () {
        that._view.openCreateModal();
        loading.hide();
      }, 100);
    });

    $("#btnMudancaLote").on("click", event => {
      var that = this;
      var loading = FLUIGC.loading(window);
      loading.show();
      setTimeout(function () {
        that._view.modalAlteracaoLote();
        loading.hide();
      }, 100);
    })

    $("#btnExcluirLote").on("click", event => {
      this._view.modalExclusaoLote();
    })

    $("#btnFilter").on("click", event => {
      var that = this;
      var loading = FLUIGC.loading(window);
      loading.show();
      setTimeout(function () {

        let codColigada = that._view._filters["filterColigada"].getSelectedItems()[0]?.codColigada
        let codCentroCusto = that._view._filters["filterCentroCusto"].getSelectedItems()[0]?.codCcusto
        let codGrup = that._view._filters["filterGrupo"].getSelectedItems()[0]?.groupId

        let constraints = [{
          name: "codigoColigada",
          value: codColigada,
        }, {
          name: "codigoCentroCusto",
          value: codCentroCusto,
        }, {
          name: "codGrup",
          value: codGrup,
        }]

        that._view._buildTableGrupos(constraints)

        loading.hide();
      }, 100);
    });

    $("#btnExportar").on("click", event => {
      var that = this;
      var loading = FLUIGC.loading(window);
      loading.show();
      setTimeout(function () {

        loading.hide();
      }, 100);
    });

    $("#btnExportTable").on("click", event => {
      var that = this;
      var loading = FLUIGC.loading(window);
      loading.show();
      setTimeout(function () {
        var filename = "Parametrizacao Contas a Pagar Corporativo";

        var tbl = $("#tableGrupo table tbody tr").map(function () {
          var $row = $(this);
          return {
            "Coligada": $row.find(".tdColigada").text(),
            "Cod. Centro de Custo": $row.find(".tdCodigoCentroCusto").text(),
            "Centro de Custo": $row.find(".tdCentroCusto").text(),
            "Grupo Fluig": $row.find(".tdGrupo").text()
          }
        }).get();

        that.exportToExcel(tbl, filename);
        loading.hide();
      }, 100);

    });
  }

  validateAndSendDataToCreateOrEditCard(documentId = "") {
    var parentDocument = WCMAPI.serverURL.indexOf("fluigteste") > -1
      ? "13888"
      : "TODO_ID_PASTA_PROD";
    let msg = ""
    if ($("#coligadaModal").val() == "") {
      msg += "Preencha a coligada \n"
    }
    if ($("#centroCustoModal").val() == "") {
      msg += "Preencha o centro de custo\n"
    }
    if ($("#grupoModal").val() == "") {
      msg += "Preencha o grupo"
    }

    if (msg != "") {
      FLUIGC.toast({
        title: "Todos os campos devem ser preenchidos:",
        message: msg,
        type: "warning"
      });

      return false;
    }
    let codigoColigada = this._view._filters["filterColigadaModal"].getSelectedItems()[0].codColigada
    let coligada = this._view._filters["filterColigadaModal"].getSelectedItems()[0].nomeFantasia

    let codigoCentroCusto = this._view._filters["filterCentroCustoModal"].getSelectedItems()[0].codCcusto
    let centroCusto = this._view._filters["filterCentroCustoModal"].getSelectedItems()[0].nome

    let codGrup = this._view._filters["filterGrupoModal"].getSelectedItems()[0].groupId
    let grupo = this._view._filters["filterGrupoModal"].getSelectedItems()[0].groupDescription

    let dataToCreateOrEditCard = {
      coligada,
      codigoColigada,
      centroCusto,
      codigoCentroCusto,
      grupo,
      codGrup,
    }

    if (documentId !== "") {
      dataToCreateOrEditCard["documentId"] = documentId
    } else {
      dataToCreateOrEditCard["parentDocument"] = parentDocument // -> AMBIENTE DE TESTE
    }

    if (documentId === "" ? this._model.verifyExistCard(codigoColigada, codigoCentroCusto, codGrup) : false) {
      FLUIGC.toast({
        title: "Já existe um registro cadastrado com esses parâmetros.",
        message: "",
        type: "danger"
      });
      return false;
    } else {
      if (documentId === "" ? this._model.createCard(dataToCreateOrEditCard) : this._model.editCard(dataToCreateOrEditCard)) {
        FLUIGC.toast({
          title: documentId == "" ? "Registro cadastrado com sucesso!" : "Registro alterado com sucesso!",
          message: "",
          type: "success"
        })

        this._view._buildTableGrupos([])
        return true;
      } else {
        FLUIGC.toast({
          title: documentId == "" ? "Erro ao cadastrar registro." : "Erro ao editar registro.",
          message: "",
          type: "danger"
        })
        return false;
      }
    }
  }


  alteraLotes(docIds, grupo, codGrup)
  {
    
    let dataBatch = []

    for (let i = 0; i < docIds.length; i++) {
      let reg = {
        documentId: docIds[i].documentid,
        grupo,
        codGrup,
      }

      dataBatch.push(reg)
    }

    try
    {
      this._model.alteraLotes(dataBatch)
      FLUIGC.toast({
        title: "Registros alterados com sucesso!",
        message: "",
        type: "success"
      })
      this._view._buildTableGrupos([])
      return true;
    }catch
    {
      FLUIGC.toast({
        title: "Erro ao alterar lote.",
        message: "",
        type: "danger"
      })
      return false;
    }
  }


  exportToExcel(data, filename) {
    if (!data.length) {
      FLUIGC.toast({
        title: "Nenhum registro para exportar.",
        message: "",
        type: "warning"
      });
      return false;
    }

    const columnHeaders = Object.keys(data[0]);
    const csvContent = "data:text/csv;charset=utf-8,"
      + columnHeaders.join(";") + "\n"
      + data.map(obj => columnHeaders.map(key => obj[key]).join(";")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}




