<div id="MyWidget_${instanceId}" class="super-widget wcm-widget-class fluig-style-guide"
    data-params="MyWidget.instance()">
    <script type="text/javascript" src="/webdesk/vcXMLRPC.js"></script>
    <script src="/ecm_resources/resources/assets/forms/forms.js"></script>

    

    <div class="panel">
        <div class="row panel-heading fs-align-items-center">
            <div class="col-sm-12 col-12 text-center fs-lg-margin-bottom">
                <h1>Parametrização Contas a Pagar - Corporativo</h1>
            </div>
        </div>
    </div>

    <!-- painel filtro -->
    <div class="panel panel-danger" id="painelId">
        <div class="panel-heading">
            <h3 class="panel-title"><b>Filtrar</b></h3>
        </div>
        <div class="panel-body">
            <div class="row">
                <div class="col-md-4">
                    <label for="coligada">Coligada</label>
                    <input type="text" id="coligada" name="coligada" class="form-control">
                </div>
                <div class="col-md-3">
                    <label for="centroCusto">Centro de Custo</label>
                    <input type="text" id="centroCusto" name="centroCusto" class="form-control">
                </div>
                <div class="col-md-3">
                    <label for="grupo">Grupo</label>
                    <input type="text" id="grupo" name="grupo" class="form-control">
                </div>
                <div class="col-md-2">
                    <label style="width:100%">&nbsp;</label>
                    <button id="btnFilter" class="btn btn-info form-control">Pesquisar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- painel Solicitações -->
    <div class="panel panel-danger" id="painelId">
        <div class="panel-heading">
            <div class="row">
                <div class="col-md-5">
                    <h3 class="panel-title" style="margin-top: 8px;"><b>Parametrizações</b></h3>
                </div>
                <div class="col-md-2">
                    <button type="button" class="btn form-control" id="btnExcluirLote" style="background-color: #ff8119; border: none; box-shadow: none; color: #fff; outline: none;">Excluir selecionados</button>
                </div>
                <div class="col-md-2">
                    <button id="btnMudancaLote" class="btn btn-success form-control">Alterar grupos selecionados</button>
                </div>
                <div class="col-md-1">
                    <button class="btn btn-success form-control" id="btnExportTable" title="Exportar tabela">
                        <i class="flaticon flaticon-download icon-sm" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="col-md-2">
                    <button id="btnNovoGrupo" class="btn btn-info form-control">
                        <i class="flaticon flaticon-add-box icon-xs" aria-hidden="true"></i>
                        NOVO CADASTRO
                    </button>
                </div>
            </div>
        </div>
        <div class="panel-body">
            <div id="tableGrupo"></div>
        </div>
    </div>
    <script type="text/template" class="template_grupos">
        <tr>

            <td style="display:none" class="tdDocumentId">{{documentid}}</td>
            <td style="display:none" class="tdcodigoColigada">{{codigoColigada}}</td>
            <td style="display:none" class="tdcodGrup">{{codGrup}}</td>
            <td>
                <input type="checkbox" class="checkboxGrupo" data-documentid="{{documentid}}">
            </td>
            <td class="tdColigada">{{coligada}}</td>
            <td class="tdCodigoCentroCusto">{{codigoCentroCusto}}</td>
            <td class="tdCentroCusto">{{centroCusto}}</td>
            <td class="tdGrupo">{{grupo}}</td>
            <td class="tdButtons">
                <button type="button" class="btn btn-danger btn-sm btnDeleteGrupo"  data-toggle="tooltip" data-placement="top" title="Remover"> 
                <i class="flaticon flaticon-trash icon-xs" aria-hidden="true"></i>
                </button>
                <button type="button" class="btn btn-info btn-sm btnEditRegister"  data-toggle="tooltip" data-placement="top" title="Editar"> 
                <i class="flaticon flaticon-edit icon-xs" aria-hidden="true"></i>
                </button>
            </td>
            </tr>
      </script>
    
</div>



