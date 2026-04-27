sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("nm.project6.controller.MainAppPage", {
        onInit() {

             

        },

        onItemSelect:function(oEvent){
           var ekey = oEvent.getParameter("item").getKey();
           var oRouter = this.getOwnerComponent().getRouter();

           if(ekey === "dashboard"){
           oRouter.navTo("dashboard");
           }
           if(ekey === "departments"){
          oRouter.navTo("departments")
           }
          if(ekey === "reports"){
           oRouter.navTo("reports");
         }


        }

    });
});