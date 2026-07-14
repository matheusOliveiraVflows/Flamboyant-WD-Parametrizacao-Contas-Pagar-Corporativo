class Model {
  constructor(controller) {
    this._controller = controller;
  }

  getGrupos(constraints = []) {

    var constraintsArray = new Array();

    constraints.forEach(constraint => {
      if (constraint.value != "" && constraint.value != null && constraint.value != undefined) {
        constraintsArray.push(
          DatasetFactory.createConstraint(constraint.name, constraint.value, constraint.value, ConstraintType.MUST)
        )
      }
    })

    let dsFormParametrizacaoContasPagarCorporativo_SQL = DatasetFactory.getDataset("dsFormParametrizacaoContasPagarCorporativo_SQL", null, constraintsArray, null);
    return dsFormParametrizacaoContasPagarCorporativo_SQL.values;
  }

  createCard(dataToCreateCard) {
    
    dataToCreateCard.usuarioInclusao = WCMAPI.user
    dataToCreateCard.dataHoraInclusao = this.dataTime()
    let fields = new Array();

    Object.keys(dataToCreateCard).forEach(k => {
      fields.push(
        JSON.stringify({
          campo: k,
          valor: dataToCreateCard[k]
        })
      )
    })

    let dsCreateCard = DatasetFactory.getDataset("dsCreateCard", fields, null, null);

    if (dsCreateCard) {
      if (dsCreateCard.values.length) {
        if (dsCreateCard.values[0].codRetorno != "ERRO") {
          return true
        } else {
          return false
        }
      } else {
        return false
      }
    } else {
      return false
    }
  }

  editCard(dataToEditCard) {

    dataToEditCard.usuarioAtualizacao = WCMAPI.user
    dataToEditCard.dataHoraAtualizacao = this.dataTime()

    let fields = new Array();

    Object.keys(dataToEditCard).forEach(k => {
      fields.push(
        JSON.stringify({
          campo: k,
          valor: dataToEditCard[k]
        })
      )
    })

    let dsUpdateCard = DatasetFactory.getDataset("dsUpdateCard", fields, null, null);

    if (dsUpdateCard) {
      if (dsUpdateCard.values.length) {
        if (dsUpdateCard.values[0].codRetorno != "ERRO") {
          return true
        } else {
          return false
        }
      } else {
        return false
      }
    } else {
      return false
    }
  }

  deleteCard(objDocumentId, showToast = true) {
    let fields = new Array();

    Object.keys(objDocumentId).forEach(k => {
      fields.push(
        JSON.stringify({
          campo: k,
          valor: objDocumentId[k]
        })
      )
    })

    let dsDeleteCard = DatasetFactory.getDataset("dsDeleteCard", fields, null, null);

    if (dsDeleteCard) {
      if (dsDeleteCard.values.length) {
        if (dsDeleteCard.values[0].codRetorno != "ERRO") {
          if (showToast) {
            FLUIGC.toast({
              title: "Registro removido com sucesso!",
              message: "",
              type: "success"
            })
          }
          return true
        } else {
          if (showToast) {
            FLUIGC.toast({
              title: "Erro ao remover registro.",
              message: "",
              type: "danger"
            })
          }
          return false
        }
      } else {
        if (showToast) {
          FLUIGC.toast({
            title: "Erro ao remover registro.",
            message: "",
            type: "danger"
          })
        }
        return false
      }
    } else {
      if (showToast) {
        FLUIGC.toast({
          title: "Erro ao remover registro.",
          message: "",
          type: "danger"
        })
      }
      return false
    }
  }

  alteraLotes(dataBatch)
  {
    try{
      for(let data of dataBatch) {
        this.editCard(data)
      }
    }catch(e) 
    {
      throw e;
    }
  }

  verifyExistCard(codColigada, codCentroCusto, codGrup) {
    let dsFormParametrizacaoContasPagarCorporativo_SQL = DatasetFactory.getDataset("dsFormParametrizacaoContasPagarCorporativo_SQL", null, new Array(
      DatasetFactory.createConstraint("codigoColigada", codColigada, codColigada, ConstraintType.MUST),
      DatasetFactory.createConstraint("codigoCentroCusto", codCentroCusto, codCentroCusto, ConstraintType.MUST),
      DatasetFactory.createConstraint("codGrup", codGrup, codGrup, ConstraintType.MUST)
    ), null);

    if (dsFormParametrizacaoContasPagarCorporativo_SQL.values.length > 0) {
      if (dsFormParametrizacaoContasPagarCorporativo_SQL.values[0].codGrup == codGrup) {
        return true;
      }
    } else {
      return false;
    }
  }

  dataTime() {
    let today = new Date();
    let year = today.getFullYear();
    let month = (today.getMonth() + 1) < 10 ? '0' + (today.getMonth() + 1) : (today.getMonth() + 1);
    let day = today.getDate() < 10 ? '0' + today.getDate() : today.getDate();
    let hour = today.getHours() < 10 ? '0' + today.getHours() : today.getHours();
    let minute = today.getMinutes() < 10 ? '0' + today.getMinutes() : today.getMinutes();
    let second = today.getSeconds() < 10 ? '0' + today.getSeconds() : today.getSeconds();
    let currentHour = hour + ":" + minute + ":" + second;
    let currentDate = day + '/' + month + '/' + year;
    let currentTime = currentDate + "  " + currentHour;
    return currentTime
  }

}


