sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("nm.project6.controller.Dashboard", {
        onInit() {

            var dash={
                "sai":{
                    "Email": "saisnigdha2305@gmail.com",
                    "Phone": "7978132166",
                    "Department": "SAPUI5 Developer"
                }
            };

             var Emp= new JSONModel(dash);
             this.getView().setModel(Emp,"employeeDetails")

        }
    });
});