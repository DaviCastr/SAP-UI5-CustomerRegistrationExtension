sap.ui.define([
	"apps/dflc/customerregistration/controller/Worklist.controller",
	"sap/m/MessageToast",
	"sap/m/MessageBox"
], function(CustomController, MessageToast, MessageBox) {
	"use strict";
	return CustomController.extend("apps.dflc.customerregistration/YY1_CSTREX_DFLC/controller.WorklistCustom", {
		//chamando controle SUPER
		onInit: function() {
			CustomController.prototype.onInit.apply(this, arguments);
		},
		//implementação de HOOK
		onChangeStatusCheck: function(oData) {
			if (oData.Status === '7') {
				MessageBox.alert("Ultimo Status atingido: " + oData.Status);
				return;
			}
		},
		//REDEFINIÇÃO DE função implementada
		onCustomerDeleteTwo: function(oEvent) {
			// voce pode reescrever a logica original adicionando validações,
			//por exemplo só pode deletar se tiver algum status especifico 
			var oTable = this.byId("table");
			var aItens = oTable.getSelectedContextPaths();
			var obj;
			for (var i = 0; i < aItens.length; i++) {
				obj = this.getView().getModel().getProperty(aItens[i]);
				if (obj.Status !== '6') {
					MessageBox.alert(this.oI18n?.getText("invalidStatus"));
					return;
				}
				this.getView().getModel().remove(aItens[i], {
					success: function() {
						MessageToast.show(this.oI18n?.getText("customerDeletedSuccessfully"));
					}.bind(this),
					error: function(e) {
						MessageToast.show(this?.oI18n?.getText("erroToDeleteCustomer"));
					}.bind(this)
				});
			}
		},
		
		onPressExtendedRead: function(oEvent) {

			MessageBox.alert("teste")

		}
	});
});