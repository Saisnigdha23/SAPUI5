sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], (Controller,MessageToast,JSONModel) => {
    "use strict";

    return Controller.extend("project2.controller.View1", {


         onInit() {
         
         const oData = {
            recipient : {
               name : "World"
            }
         };
         const oModel = new JSONModel(oData);
         this.getView().setModel(oModel);




          var ooData = {
                Employees: [
                    { FirstName: "Sai", LastName: "Snigdha", Country: "India", Designation: "CEO" },
                    { FirstName: "Bisal", LastName: "Singh", Country: "India", Designation: "X-CEO" },
                    { FirstName: "Swasmit", LastName: "Mohanty", Country: "India", Designation: "Developer" }
                ]
            };

            var ooModel = new JSONModel(ooData);
            this.getView().setModel(ooModel);






        // from project-4 folder


            var Emp={
        "employeee":[
            {
                "EmpId":1,
                "Name":"Saeee",
                "Department":"HR",
                "Salary": 99999,
                "Location":"BBSR"
            },
            {
                "EmpId":2,
                "Name":"Lipuu",
                "Department":"Sales",
                "Salary": 88888,
                "Location":"Hyderabad"
            },
            {
                "EmpId":3,
                "Name":"Soumya",
                "Department":"developer",
                "Salary": 77777,
                "Location":"Bangalore"
            },
            {
                "EmpId":4,
                "Name":"Pratyusha",
                "Department":"sales",
                "Salary": 66666,
                "Location":"Tamil Nadu"
            },
            {
                "EmpId":5,
                "Name":"Archana",
                "Department":"HR",
                "Salary": 55555,
                "Location":"Vizag"
            }
        ]
        
    }

      var oEmp= new JSONModel(Emp);
      this.getView().setModel(oEmp,"employeeData")


      var oEmp= new JSONModel();
      this.getView().setModel(oEmp,"employeeData2")

      },
       onRowClick: function(oEvent){
            console.log(oEvent)
            var oItem = oEvent.getParameter("listItem");
            var oContext = oItem.getBindingContext("employeeData");
            var oData = oContext.getObject();
            this.getView().getModel("employeeData2").setData(oData)
            

        },









      onPress(oEvent){
        console.log(oEvent)
             var uusername = this.byId("usernameInput").getValue();
            var ppassword = this.byId("passwordInput").getValue();

            if (uusername && ppassword) {
                MessageToast.show("Login successful!");
            }
        },



        onShowHello() {
        MessageToast.show("Hello World");
      },


      onSubmit(){
    MessageToast.show("Submitted successfully");
}
       
    });
});