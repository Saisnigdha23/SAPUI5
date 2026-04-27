sap.ui.define([
    "sap/ui/core/mvc/Controller",
], (Controller) => {
    "use strict";

    return Controller.extend("project5.controller.View1", {


        onInit() {
          

        } ,

        onRowClick: function (oEvent) {

    var oItem = oEvent.getParameter("listItem"); 
    var oContext = oItem.getBindingContext("EmployeeModel"); 
    var sPath = oContext.getPath();

    var oRouter = this.getOwnerComponent().getRouter();

    oRouter.navTo("AppliancesDetail", {
        sPath:window.encodeURIComponent(sPath)
    });
},



        onEditPress: function () {

        var sPath = this.getView().getBindingContext("EmployeeModel").getPath();

        this.getOwnerComponent().getRouter().navTo("AppliancesEditDetail", {
        sPath: encodeURIComponent(sPath)
    });
    }

        




    });
});