sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("nm.project6.controller.Reports", {
        onInit() {

            var Emp = {
                "employeee": [
                    {
                        "name": "Ankit",
                        "department": "IT",
                        "role": "Developer",
                        "presentDays": 21,
                        "salary": 52000
                    },
                    {
                        "name": "Neha",
                        "department": "HR",
                        "role": "HR Executive",
                        "presentDays": 22,
                        "salary": 48000
                    },
                    {
                        "name": "Rohan",
                        "department": "Finance",
                        "role": "Accountant",
                        "presentDays": 20,
                        "salary": 53000
                    },
                    {
                        "name": "Kavya",
                        "department": "IT",
                        "role": "Tester",
                        "presentDays": 23,
                        "salary": 47000
                    }
                ]
            };

            var oModel = new JSONModel(Emp);
            this.getView().setModel(oModel);
         
        }
    });
});