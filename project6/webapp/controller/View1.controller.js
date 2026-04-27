sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("nm.project6.controller.View1", {
        onInit() {

        },

        onLogin:function(){
            var sUser=this.byId("username").getValue();
            var sPswd=this.byId("password").getValue();

            if(sUser=="sai" && sPswd=="sai"){
                var oRouter=this.getOwnerComponent().getRouter();
                oRouter.navTo("MainAppPage")
            } else{
                MessageToast.show("ERROR");
            }
        },


        tree:function(){
            var oRouter=this.getOwnerComponent().getRouter();
            oRouter.navTo("treepage");
        }
    });
});