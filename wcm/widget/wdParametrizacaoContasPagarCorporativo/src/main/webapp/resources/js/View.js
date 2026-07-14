class View {
  constructor(controller, model) {
    this._controller = controller;
    this._model = model;

    this._tables = new Object();
    this._filters = new Object();
    this._modals = new Object();

    this._createFilters();
    this._buildTableGrupos([]);
  };

  _createFilters() {
    var that = this;
    let coligada = DatasetFactory.getDataset("dsGetColigada_Sensedia", null, null, null).values
    this._filters["filterColigada"] = FLUIGC.filter('#coligada', {
      source: coligada,
      displayKey: 'nomeFantasia',
      multiSelect: false,
      tagMaxWidth: 800,
      style: {
        autocompleteTagClass: 'tag-gray',
        tableSelectedLineClass: 'info'
      },
      table: {
        header: [
          {
            'title': 'COD',
            'dataorder': 'codColigada',
            'standard': true
          },
          {
            'title': 'Coligada',
            'dataorder': 'nomeFantasia',
            'standard': true
          },
        ],
        renderContent: ["codColigada", "nomeFantasia"]
      }
    });



    this._filters["filterCentroCusto"] = FLUIGC.filter('#centroCusto', {
      source: {
        url: `/api/public/ecm/dataset/search?datasetId=dsGetCCusto_Sensedia&filterFields=active,true,ambiente,HML,codColigada,null&searchField=nome&`,
        contentType: 'application/json',
        root: 'content',
        pattern: '',
        limit: 10,
        offset: 0,
        patternKey: 'searchValue',
        limitkey: 'limit',
        offsetKey: 'offset',
      },
      pagination: false,
      displayKey: 'nome',
      multiSelect: false,
      tagMaxWidth: 800,
      style: {
        autocompleteTagClass: 'tag-gray',
        tableSelectedLineClass: 'info'
      },
      table: {
        header: [{
          'title': 'Centro de Custo',
          'dataorder': 'nome',
          'standard': true
        }, {
          'title': 'Cod.',
          'dataorder': 'codCcusto'
        }],
        renderContent: ["nome", "codCcusto"]
      }
    });

    this._filters["filterGrupo"] = FLUIGC.filter('#grupo', {
      source: this._groupSource(),
      displayKey: 'groupDescription',
      multiSelect: false,
      tagMaxWidth: 800,
      style: {
        autocompleteTagClass: 'tag-gray',
        tableSelectedLineClass: 'info'
      },
      table: {
        header: [{
          'title': 'Grupo Fluig',
          'dataorder': 'groupDescription',
          'standard': true
        }, {
          'title': 'Código',
          'dataorder': 'groupId'
        }],
        renderContent: ["groupDescription", "groupId"]
      }
    });

    // this._filters["filterAlcadas"] = FLUIGC.filter('#alcada', {
    //   source: {
    //     url: '/api/public/ecm/dataset/search?datasetId=dsFormCadastroAlcadas&searchField=cargo&',
    //     contentType: 'application/json',
    //     root: 'content',
    //     pattern: '',
    //     limit: 10,
    //     offset: 0,
    //     patternKey: 'searchValue',
    //     limitkey: 'limit',
    //     offsetKey: 'offset'
    //   },
    //   displayKey: 'cargo',
    //   multiSelect: false,
    //   style: {
    //     autocompleteTagClass: 'tag-gray',
    //     tableSelectedLineClass: 'info'
    //   },
    //   table: {
    //     header: [{
    //       'title': 'Cargo',
    //       'standard': true
    //     }, {
    //       'title': 'Valor Inicial',
    //     }, {
    //       'title': 'Valor Final',
    //     }],
    //     renderContent: ["cargo", "valorInicial", "valorFinal"]
    //   }
    // });

    // this._filters["filterColigada"].on('fluig.filter.item.added', function (data) {
    //   that._filters["filterCentroCusto"].reload({
    //     source: {
    //       url: `/api/public/ecm/dataset/search?datasetId=dsGetCentroCusto&filterFields=CODCOLIGADA,${data.item.CODCOLIGADA}&searchField=nome&`,
    //       contentType: 'application/json',
    //       root: 'content',
    //       pattern: '',
    //       limit: 10,
    //       offset: 0,
    //       patternKey: 'searchValue',
    //       limitkey: 'limit',
    //       offsetKey: 'offset'
    //     },
    //     displayKey: 'NOME',
    //     multiSelect: false,
    //     style: {
    //       autocompleteTagClass: 'tag-gray',
    //       tableSelectedLineClass: 'info'
    //     },
    //     table: {
    //       header: [{
    //         'title': 'Centro de Custo',
    //         'dataorder': 'NOME',
    //         'standard': true
    //       }, {
    //         'title': 'Cod.',
    //         'dataorder': 'CODCCUSTO'
    //       }],
    //       renderContent: ["NOME", "CODCCUSTO"]
    //     }
    //   })
    // });
    this._filters["filterCentroCusto"].disable(true)
    this._filters["filterColigada"].on('fluig.filter.item.added', function (data) {
      let centroCusto = DatasetFactory.getDataset("dsGetCCusto_Sensedia", null, [
        DatasetFactory.createConstraint("codColigada", data.item.codColigada, data.item.codColigada, ConstraintType.MUST)
      ], null).values
      that._filters["filterCentroCusto"].disable(false)
      that._filters["filterCentroCusto"].reload({
        source: centroCusto,
        pagination: false,
        displayKey: 'nome',
        multiSelect: false,
        tagMaxWidth: 800,
        style: {
          autocompleteTagClass: 'tag-gray',
          tableSelectedLineClass: 'info'
        },
        table: {
          header: [{
            'title': 'Centro de Custo',
            'dataorder': 'nome',
            'standard': true
          }, {
            'title': 'Cod.',
            'dataorder': 'codCcusto'
          }],
          renderContent: ["nome", "codCcusto"]
        }
      })
      that._filters["filterCentroCusto"].removeAll()
    });

    this._filters["filterColigada"].on('fluig.filter.itemRemoved', function (data) {
      that._filters["filterCentroCusto"].removeAll()
      that._filters["filterCentroCusto"].disable(true)
    });
  }

  _groupSource() {
    return {
      url: '/api/public/ecm/dataset/search?datasetId=group&searchField=groupDescription&',
      contentType: 'application/json',
      root: 'content',
      pattern: '',
      limit: 10,
      offset: 0,
      patternKey: 'searchValue',
      limitkey: 'limit',
      offsetKey: 'offset'
    }
  }

  _buildTableGrupos(constraints) {
    var that = this;

    var registers = this._model.getGrupos(constraints);

    this._tables["gruposTable"] = FLUIGC.datatable('#tableGrupo', {
      dataRequest: registers,
      renderContent: '.template_grupos',
      header: [
        { 'title': `<input id="selectAll" type="checkbox">` },
        {
          'title': 'Coligada',
          'dataorder': ''
        },
        {
          'title': 'Cód. Centro de Custo',
          'dataorder': ''
        },
        {
          'title': 'Centro de Custo',
          'dataorder': ''
        },
        {
          'title': 'Grupo Fluig',
          'dataorder': ''
        },
        { 'title': 'Ações' },
      ],
      search: {
        enabled: false,
      },
      navButtons: {
        enabled: false,
      },
      classSelected: 'warning',
    }, function (err, data) {
      if (!err) {
        $(".btnDeleteGrupo").on("click", event => {
          FLUIGC.message.confirm({
            message: 'Deseja realmente deletar esse registro?',
            title: 'Confirmação',
            labelYes: 'Sim',
            labelNo: 'Não'
          }, function (result, el, ev) {
            if (result) {
              var btn = event.currentTarget;

              let documentId = $(btn).closest("tr").find(".tdDocumentId").text();
              let objDocumentId = {
                documentId: documentId
              }

              var loading = FLUIGC.loading(window);
              loading.show();
              setTimeout(function () {
                that._model.deleteCard(objDocumentId);
                that._buildTableGrupos();
                loading.hide();
              }, 100);
            }
          });
        });

        $(`#selectAll`).click((event) => {
          var input = event.target;
          var isChecked = $(input).prop("checked");
          that.controllerCheckboxs(input, isChecked);
      });

        $(".btnEditRegister").on("click", event => {
          var btn = event.currentTarget;

          let documentId = $(btn).closest("tr").find(".tdDocumentId").text();
          let codigoColigada = $(btn).closest("tr").find(".tdcodigoColigada").text();
          let coligada = $(btn).closest("tr").find(".tdColigada").text();
          let codigoCentroCusto = $(btn).closest("tr").find(".tdCodigoCentroCusto").text();
          let centroCusto = $(btn).closest("tr").find(".tdCentroCusto").text();
          let codGrup = $(btn).closest("tr").find(".tdcodGrup").text();
          let grupo = $(btn).closest("tr").find(".tdGrupo").text();

          let dataToInputsModalEditCard = {
            documentId,
            codigoColigada,
            coligada,
            codigoCentroCusto,
            centroCusto,
            codGrup,
            grupo
          }

          var loading = FLUIGC.loading(window);
          loading.show();
          setTimeout(function () {
            that.openEditModal(dataToInputsModalEditCard);
            loading.hide();
          }, 100);
        });
      }
    });
  }

  controllerCheckboxs(input, isChecked) {
    isChecked ? $(input).closest("table").find(".checkboxGrupo").prop("checked", true) : $(input).closest("table").find(".checkboxGrupo").prop("checked", false);
  }

  openCreateModal() {
    let that = this;
    this._modals["createModal"] = FLUIGC.modal({
      title: 'Cadastrar novo registro',
      content: that.contentForCreateModalAndEditModal(),
      id: 'createModal',
      size: 'full',
      actions: [{
        'label': 'Cancelar',
        'autoClose': true
      }]
    }, function (err, data) {
      if (!err) {
        $("#createModal").find("button[data-dismiss='modal']:contains('Cancelar')").parent().append("<button class='btn btn-success' id='btnModalCreateCard'>Cadastrar</button>");

        that.crateFiltersModal();

        $("#btnModalCreateCard").on("click", event => {
          let msg = ""
          if ($("#coligadaModal").val() == "") {
            msg += "Preencha a coligada <br>"
            $("#coligadaModal").next().attr('style', 'border-color: red')
            $("#coligadaModal").next().next().first().attr('style', 'border-color: red; background-color: red')
          } else {
            $("#coligadaModal").next().removeAttr('style')
            $("#coligadaModal").next().next().first().removeAttr('style')
          }
          if ($("#centroCustoModal").val() == "") {
            msg += "Preencha o centro de custo <br>"
            $("#centroCustoModal").next().attr('style', 'border-color: red')
            $("#centroCustoModal").next().next().first().attr('style', 'border-color: red; background-color: red')
          } else {
            $("#centroCustoModal").next().removeAttr('style')
            $("#centroCustoModal").next().next().first().removeAttr('style')
          }
          if ($("#grupoModal").val() == "") {
            msg += "Preencha o grupo"
            $("#grupoModal").next().attr('style', 'border-color: red')
            $("#grupoModal").next().next().first().attr('style', 'border-color: red; background-color: red')
          } else {
            $("#grupoModal").next().removeAttr('style')
            $("#grupoModal").next().next().first().removeAttr('style')
          }

          if (msg != "") {
            FLUIGC.toast({
              title: "Todos os campos devem ser preenchidos:",
              message: msg,
              type: "warning"
            });

            return false;
          }
          FLUIGC.message.confirm({
            message: 'Deseja realmente inserir esse registro?',
            title: 'Confirmação',
            labelYes: 'Sim',
            labelNo: 'Não'
          }, function (result, el, ev) {
            if (result) {
              var loading = FLUIGC.loading(window);
              loading.show();
              setTimeout(function () {
                if (that._controller.validateAndSendDataToCreateOrEditCard()) {
                  that._modals["createModal"].remove();
                }
                loading.hide();
              }, 100);
            }
          });

        });
      }
    });
  }

  openEditModal(dataToInputsModalEditCard) {
    let that = this;
    this._modals["editModal"] = FLUIGC.modal({
      title: 'Editar registro',
      content: that.contentForCreateModalAndEditModal(),
      id: 'editModal',
      size: 'full',
      actions: [{
        'label': 'Cancelar',
        'autoClose': true
      }]
    }, function (err, data) {
      if (!err) {
        $("#editModal").find("button[data-dismiss='modal']:contains('Cancelar')").parent().append("<button class='btn btn-success' id='btnModalEditCard'>Salvar</button>");
        that.crateFiltersModal();

        that._filters["filterColigadaModal"].add({ "codColigada": dataToInputsModalEditCard.codigoColigada, "nomeFantasia": dataToInputsModalEditCard.coligada });
        that._filters["filterCentroCustoModal"].add({ "codCcusto": dataToInputsModalEditCard.codigoCentroCusto, "nome": dataToInputsModalEditCard.centroCusto });
        that._filters["filterGrupoModal"].add({ "groupId": dataToInputsModalEditCard.codGrup, "groupDescription": dataToInputsModalEditCard.grupo });

        $('#codColigadaModal').val(dataToInputsModalEditCard.codigoColigada)
        $('#codCentroCustoModal').val(dataToInputsModalEditCard.codigoCentroCusto)
        $('#codGrupoModal').val(dataToInputsModalEditCard.codGrup)

        $("#btnModalEditCard").on("click", event => {
          let msg = ""
          if ($("#coligadaModal").val() == "") {
            msg += "Preencha a coligada <br>"
            $("#coligadaModal").next().attr('style', 'border-color: red')
            $("#coligadaModal").next().next().first().attr('style', 'border-color: red; background-color: red')
          } else {
            $("#coligadaModal").next().removeAttr('style')
            $("#coligadaModal").next().next().first().removeAttr('style')
          }
          if ($("#centroCustoModal").val() == "") {
            msg += "Preencha o centro de custo <br>"
            $("#centroCustoModal").next().attr('style', 'border-color: red')
            $("#centroCustoModal").next().next().first().attr('style', 'border-color: red; background-color: red')
          } else {
            $("#centroCustoModal").next().removeAttr('style')
            $("#centroCustoModal").next().next().first().removeAttr('style')
          }
          if ($("#grupoModal").val() == "") {
            msg += "Preencha o grupo"
            $("#grupoModal").next().attr('style', 'border-color: red')
            $("#grupoModal").next().next().first().attr('style', 'border-color: red; background-color: red')
          } else {
            $("#grupoModal").next().removeAttr('style')
            $("#grupoModal").next().next().first().removeAttr('style')
          }

          if (msg != "") {
            FLUIGC.toast({
              title: "Todos os campos devem ser preenchidos:",
              message: msg,
              type: "warning"
            });

            return false;
          }
          FLUIGC.message.confirm({
            message: 'Deseja realmente alterar esse registro?',
            title: 'Confirmação',
            labelYes: 'Sim',
            labelNo: 'Não'
          }, function (result, el, ev) {
            if (result) {
              var loading = FLUIGC.loading(window);
              loading.show();
              setTimeout(function () {
                if (that._controller.validateAndSendDataToCreateOrEditCard(dataToInputsModalEditCard.documentId)) {
                  that._modals["editModal"].remove();
                }
                loading.hide();
              }, 100);
            }
          });

        })
      }
    });
  }

  crateFiltersModal() {
    var that = this;
    let coligada = DatasetFactory.getDataset("dsGetColigada_Sensedia", null, null, null).values
    this._filters["filterColigadaModal"] = FLUIGC.filter('#coligadaModal', {
      source: coligada,
      pagination: false,
      displayKey: 'nomeFantasia',
      multiSelect: false,
      tagMaxWidth: 800,
      style: {
        autocompleteTagClass: 'tag-gray',
        tableSelectedLineClass: 'info',
      },
      table: {
        header: [
          {
            'title': 'COD',
            'dataorder': 'codColigada',
            'standard': true
          },
          {
            'title': 'Coligada',
            'dataorder': 'nomeFantasia',
            'standard': true
          },
        ],
        renderContent: ["codColigada", "nomeFantasia"]
      }
    });

    this._filters["filterCentroCustoModal"] = FLUIGC.filter('#centroCustoModal', {
      source: {
        url: '/api/public/ecm/dataset/search?datasetId=dsGetCentroCusto&filterFields=active,true&searchField=NOME&',
        contentType: 'application/json',
        root: 'content',
        pattern: '',
        limit: 10,
        offset: 0,
        patternKey: 'searchValue',
        limitkey: 'limit',
        offsetKey: 'offset',
      },
      pagination: false,
      displayKey: 'NOME',
      multiSelect: false,
      tagMaxWidth: 800,
      style: {
        autocompleteTagClass: 'tag-gray',
        tableSelectedLineClass: 'info'
      },
      table: {
        header: [{
          'title': 'Centro de Custo',
          'dataorder': 'NOME',
          'standard': true
        }, {
          'title': 'Cod.',
          'dataorder': 'CODCCUSTO'
        }],
        renderContent: ["NOME", "CODCCUSTO"]
      }
    });

    this._filters["filterCentroCustoModal"].disable(true)

    this._filters["filterGrupoModal"] = FLUIGC.filter('#grupoModal', {
      source: this._groupSource(),
      displayKey: 'groupDescription',
      multiSelect: false,
      tagMaxWidth: 800,
      style: {
        autocompleteTagClass: 'tag-gray',
        tableSelectedLineClass: 'info'
      },
      table: {
        header: [{
          'title': 'Grupo Fluig',
          'dataorder': 'groupDescription',
          'standard': true
        }, {
          'title': 'Cod. Grupo',
          'dataorder': 'groupId'
        }],
        renderContent: ["groupDescription", "groupId"]
      }
    });

    this._filters["filterColigadaModal"].on('fluig.filter.item.added', function (data) {
      $('#codColigadaModal').val(data.item.codColigada)
      let centroCusto = DatasetFactory.getDataset("dsGetCCusto_Sensedia", null, [
        DatasetFactory.createConstraint("codColigada", data.item.codColigada, data.item.codColigada, ConstraintType.MUST)
      ], null).values
      that._filters["filterCentroCustoModal"].disable(false)
      that._filters["filterCentroCustoModal"].reload({
        source: centroCusto,
        displayKey: 'nome',
        multiSelect: false,
        tagMaxWidth: 800,
        style: {
          autocompleteTagClass: 'tag-gray',
          tableSelectedLineClass: 'info'
        },
        table: {
          header: [{
            'title': 'Centro de Custo',
            'dataorder': 'nome',
            'standard': true
          }, {
            'title': 'Cod.',
            'dataorder': 'codCcusto'
          }],
          renderContent: ["nome", "codCcusto"]
        }
      })
      that._filters["filterCentroCustoModal"].removeAll()
    });

    this._filters["filterCentroCustoModal"].on('fluig.filter.item.added', function (data) {
      $('#codCentroCustoModal').val(data.item.codCcusto)
    });

    this._filters["filterGrupoModal"].on('fluig.filter.item.added', function (data) {
      $('#codGrupoModal').val(data.item.groupId)
    });

    this._filters["filterCentroCustoModal"].on('fluig.filter.itemRemoved', function (data) {
      $('#codCentroCustoModal').val("")
    });

    this._filters["filterGrupoModal"].on('fluig.filter.itemRemoved', function (data) {
      $('#codGrupoModal').val("")
    });

    this._filters["filterColigadaModal"].on('fluig.filter.itemRemoved', function (data) {
      $('#codColigadaModal').val("")
      that._filters["filterCentroCustoModal"].removeAll()
      that._filters["filterCentroCustoModal"].disable(true)
    });

    $('#coligadaModal').parent().parent().attr('style','z-index: 2050 !important;')
    $('#centroCustoModal').parent().parent().attr('style','z-index: 1050 !important;')
  }
  

  contentForCreateModalAndEditModal() {
    return `
      <div class="row rowInputs">
        <div class="col-md-10 from-group">
          <label>Coligada:</label>
          <input type="text" id="coligadaModal" name="coligadaModal"  class="form-control" />
        </div>
        <div class="col-md-2 from-group">
          <label>Cod. Coligada:</label>
          <input type="text" id="codColigadaModal" name="codColigadaModal"  class="form-control" readonly/>
        </div>
      </div>
      <br>
      <div class="row">
        <div class="col-md-10 from-group">
          <label>Centro de Custo:</label>
          <input type="text" id="centroCustoModal" name="centroCustoModal" class="form-control" />
        </div>
        <div class="col-md-2 from-group">
          <label>Cod. Centro de Custo:</label>
          <input type="text" id="codCentroCustoModal" name="codCentroCustoModal" class="form-control" readonly/>
        </div>
      </div>
      <br>
      <div class="row">
        <div class="col-md-10 from-group">
          <label>Grupo Fluig:</label>
          <input type="text" id="grupoModal" name="grupoModal" class="form-control" />
        </div>
        <div class="col-md-2 from-group">
          <label>Cod. Grupo:</label>
          <input type="text" id="codGrupoModal" name="codGrupoModal" class="form-control" readonly/>
        </div>
      </div>    
      `
  }


  getSelectedRegisters() {
    return $('.checkboxGrupo:checked').map(function () {
      let row = $(this).closest("tr");

      return {
        documentid: row.find(".tdDocumentId").text(),
        coligada: row.find(".tdColigada").text(),
        codigoCentroCusto: row.find(".tdCodigoCentroCusto").text(),
        centroCusto: row.find(".tdCentroCusto").text(),
        grupo: row.find(".tdGrupo").text()
      };
    }).get();
  }

  escapeHtml(value) {
    return $("<div>").text(value == null ? "" : value).html();
  }

  contentForRegistersTable(registers) {
    return `
      <div class="table-responsive">
        <table class="table table-striped table-bordered table-hover">
          <thead>
            <tr>
              <th>Coligada</th>
              <th>Cod. Centro Custo</th>
              <th>Centro de Custo</th>
              <th>Grupo</th>
            </tr>
          </thead>
          <tbody>
            ${registers.map(item => `
              <tr>
                <td>${this.escapeHtml(item.coligada)}</td>
                <td>${this.escapeHtml(item.codigoCentroCusto)}</td>
                <td>${this.escapeHtml(item.centroCusto)}</td>
                <td>${this.escapeHtml(item.grupo)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  contentForDeleteResults(results) {
    return `
      <p>Processamento conclu\u00eddo. Confira o retorno individual de cada registro:</p>
      <div class="table-responsive">
        <table class="table table-striped table-bordered table-hover">
          <thead>
            <tr>
              <th>Coligada</th>
              <th>Cod. Centro Custo</th>
              <th>Centro de Custo</th>
              <th>Grupo</th>
              <th>Resultado</th>
            </tr>
          </thead>
          <tbody>
            ${results.map(result => `
              <tr>
                <td>${this.escapeHtml(result.register.coligada)}</td>
                <td>${this.escapeHtml(result.register.codigoCentroCusto)}</td>
                <td>${this.escapeHtml(result.register.centroCusto)}</td>
                <td>${this.escapeHtml(result.register.grupo)}</td>
                <td class="${result.success ? "success" : "danger"}" style="color: #fff;">${result.success ? "Exclu\u00eddo com sucesso" : "Erro ao excluir"}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  deleteRegisters(registers) {
    return registers.map(register => {
      try {
        return {
          register: register,
          success: this._model.deleteCard({ documentId: register.documentid }, false)
        };
      } catch (error) {
        return {
          register: register,
          success: false
        };
      }
    });
  }

  modalExclusaoLote() {
    let that = this;
    let registers = this.getSelectedRegisters();

    if (registers.length == 0) {
      FLUIGC.toast({
        title: "Nenhum item selecionado",
        message: "Selecione pelo menos um item para continuar",
        type: "warning"
      });
      return false;
    }

    this._modals["confirmExclusaoLote"] = FLUIGC.modal({
      title: 'Confirma\u00e7\u00e3o da Exclus\u00e3o Massiva',
      content: `
        <p>Confirma a exclus\u00e3o dos seguintes registros?</p>
        ${this.contentForRegistersTable(registers)}
      `,
      id: 'confirmExclusaoLote',
      size: 'large',
      actions: [
        {
          label: 'Confirmar exclus\u00e3o',
          bind: 'data-confirm-delete'
        },
        {
          label: 'Cancelar',
          autoClose: true
        }
      ]
    }, function (err, data) {
      if (!err) {
        $("[data-confirm-delete]").css({
          "background-color": "#cc3d3d",
          "border-color": "#cc3d3d",
          "color": "#fff"
        });

        $("[data-confirm-delete]").on("click", function () {
          let button = $(this);
          let loading = FLUIGC.loading(window, { textMessage: "Processando a exclus\u00e3o..." });

          button.prop("disabled", true);
          loading.show();

          setTimeout(function () {
            try {
              let results = that.deleteRegisters(registers);

              that._modals["confirmExclusaoLote"].remove();
              that._modals["resultadoExclusaoLote"] = FLUIGC.modal({
                title: 'Exclus\u00e3o Massiva executada com sucesso!',
                content: that.contentForDeleteResults(results),
                id: 'resultadoExclusaoLote',
                size: 'large',
                actions: [{
                  label: 'Fechar',
                  autoClose: true
                }]
              });

              that._buildTableGrupos([]);
            } finally {
              loading.hide();
            }
          }, 100);
        });
      }
    });
  }


  modalAlteracaoLote()
  {
    var that = this;
    /*let checkedIds = $('.checkboxGrupo:checked').map(function() {
      return $(this).data('documentid'); // Extract the data-documentid attribute
    }).get();

    if(checkedIds.length == 0)
    {
      FLUIGC.toast({
        title: "Nenhum item selecionado",
        message: "Selecione pelo menos um item para continuar",
        type: "warning"
      });
      return false;
    }

    let docIds = this._tables["gruposTable"].getData().filter(item => checkedIds.includes(item.documentid));*/

    let docIds = this.getSelectedRegisters();

    if (docIds.length == 0) {
      FLUIGC.toast({
        title: "Nenhum item selecionado",
        message: "Selecione pelo menos um item para continuar",
        type: "warning"
      });
      return false;
    }
  
    this._modals["modalAlteracaoLote"] = FLUIGC.modal({
      title: 'Alteração em Lote',
      content: `
        <div class="row">
          <div class="col-md-12 from-group">
            <label>Grupo Fluig:</label>
            <input type="text" id="grupoModal" name="grupoModal" class="form-control" />
          </div>
        </div>
      `,
      id: "modalAlteracaoLote",
      size: "large",
      actions: [
        {
          label: 'Salvar',
          bind:"data-alt-lote",
          autoClose: true,
        },
        {
        label: 'Cancelar',
        autoClose: true
      }]
  
  }, function(err, data) {
      if(!err)
      {

        that._filters["filterGrupoModalLote"] = FLUIGC.filter('#grupoModal', {
          source: that._groupSource(),
          displayKey: 'groupDescription',
          multiSelect: false,
          tagMaxWidth: 800,
          style: {
            autocompleteTagClass: 'tag-gray',
            tableSelectedLineClass: 'info'
          },
          table: {
            header: [{
              'title': 'Grupo Fluig',
              'dataorder': 'groupDescription',
              'standard': true
            }, {
              'title': 'Cod. Grupo',
              'dataorder': 'groupId'
            }],
            renderContent: ["groupDescription", "groupId"]
          }
        });

            $("[data-alt-lote]").on("click", event => {
              let msg = ""
              if ($("#grupoModal").val() == "") {
              msg += "Preencha o grupo"
              $("#grupoModal").next().attr('style', 'border-color: red')
              $("#grupoModal").next().next().first().attr('style', 'border-color: red; background-color: red')
              } else {
              $("#grupoModal").next().removeAttr('style')
              $("#grupoModal").next().next().first().removeAttr('style')
              }
        
              if (msg != "") {
              FLUIGC.toast({
                title: "Todos os campos devem ser preenchidos:",
                message: msg,
                type: "warning"
              });
        
              return false;
              }
              
              var grupo = that._filters["filterGrupoModalLote"].getSelectedItems()[0].groupDescription
              var codGrup = that._filters["filterGrupoModalLote"].getSelectedItems()[0].groupId

              that._modals["confirmAlteracaoLote"] = FLUIGC.modal({
                title: 'Confirmação',
                content: `
                  <p>Confirmar a alteração dos registros selecionados para o grupo <strong>${grupo}</strong>?</p>
                  <table class="table table-striped table-bordered table-hover">
                  <thead>
                    <tr>
                    <th>Coligada</th>
                    <th>Centro de Custo</th>
                    <th>Grupo</th>
                    </tr>
                  </thead>
                  <tbody>` +
                  docIds.map(item => `
                    <tr>
                    <td>${item.coligada}</td>
                    <td>${item.centroCusto}</td>
                    <td>${item.grupo}</td>
                    </tr>`).join('') +
                  `</tbody>
                  </table>
                `,
                id: 'confirmAlteracaoLote',
                size: 'large',
                actions: [
                  {
                  label: 'Sim',
                  bind: 'data-confirm',
                  },
                  {
                  label: 'Não',
                  autoClose: true
                  }
                ]
                }, function (err, data){
                  if(!err)
                  {
                    $("[data-confirm]").on("click", event => {
                      var loading = FLUIGC.loading(window);
                      loading.show();
                      setTimeout(function () {
                      if (that._controller.alteraLotes(docIds, grupo, codGrup)) {
                        that._modals["confirmAlteracaoLote"].remove();
                        that._modals["modalAlteracaoLote"].remove();
                      }
                      loading.hide();
                      }, 100);
                    });
                  }
                });
            })
      }
  })
}

  addError(swapClass, ...el) {

    el.forEach(element => {

      if ($(element).attr("type") == "zoom") {

        $(element)
          .parent()
          .find('.select2-selection')
          .css('background-image', 'linear-gradient(to left,#45b6da,#45b6da),linear-gradient(to left,red,red)');
      } else {

        $(element).closest("div").addClass("has-error");
      }

      if (swapClass) {

        if ($(element).attr("type") == "zoom") {
          const fun = `$(this)
                                .parent()
                                .find('.select2-selection')
                                .css('background-image', 
                                    'linear-gradient(to left,#38cf5a,#38cf5a),linear-gradient(to left,#38cf5a,#38cf5a)');`

          this.simpleListener({
            el: element,
            type: "change",
            func: fun
          });
        } else {

          this.simpleListener({
            el: element,
            type: "change",
            func: () => $(element).closest("div").removeClass("has-error").addClass("has-success")
          });
        }
      };
    })
  }
}



