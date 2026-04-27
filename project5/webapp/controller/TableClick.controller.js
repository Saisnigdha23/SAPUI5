sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("project5.controller.TableClick", {


        onInit: function () {
         var oRouter = this.getOwnerComponent().getRouter();
         oRouter.getRoute("AppliancesDetail").attachPatternMatched(this.anObjectMatched, this);
         },

        anObjectMatched: function (oEvent) {
            var sarguments=oEvent.getParameter("arguments");
            var sPath =window.decodeURIComponent(sarguments.sPath);

    
        this.getView().bindElement({
        path: sPath,
        model: "EmployeeModel"
    })
},



    onEditPress: function () {

    var sPath = this.getView().getBindingContext("EmployeeModel").getPath();

    this.getOwnerComponent().getRouter().navTo("AppliancesEditDetail", {
        sPath: encodeURIComponent(sPath)
    });
    },



    onDelete: function () {
        var oModel = this.getView().getModel("EmployeeModel");
        var sPath = oView.getBindingContext("EmployeeModel").getPath();

        var aParts = sPath.split("/");
        var iIndex = aParts[aParts.length - 1]; 
        var aData = oModel.getProperty("/Appliances");
        aData.splice(iIndex, 1);
        oModel.setProperty("/Appliances", aData);
        oModel.refresh(true);
        MessageToast.show("Product deleted successfully");
        
        this.getOwnerComponent().getRouter().navTo("RouteView1");
    }

         

        



    });
});