sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("project4.controller.View1", {
        onInit:function() {

            // var empData= {
            //     Employees: []
            // };

            
            // var empModel=new JSONModel(empData);
            // this.getView().setModel(empModel,"empModel");




        //     var companyData= {
        //         "company":{
        //             "name":"Badge Bytes",
        //             "address":"BBSR,Odisha",
        //             "code":"xyz"
        //         }
        //     }

        //     var oCompany=new JSONModel(companyData);
        //     this.getView().setModel(oCompany,"myCompany")
        //     this.getView().setModel(oCompany);




        //     var companyData2= {
        //         "company":[{
        //              "name":"Badge Bytes",
        //              "address":"BBSR,Odisha",
        //              "code":"xyz"
        //           },{
        //             "name":"Accenture",
        //             "address":[
        //                 {"at":"bbsr"},{"at":"hyderabad"}
        //             ],
        //             "code":"xyz"}
        //         ]
        //     }
        
        //     var oCompany2=new JSONModel(companyData2);
        //     this.getView().setModel(oCompany2,"myCompany2")



        //     // Create a Json Model with Students data(like student id, student name, department, address)


        //     var school={
        //         "students":{
        //             "id": "123",
        //             "name":"Saeee",
        //             "address":"qtr no. E-3,3/1 New govt. Colony, BBSR, Odisha"

        //         }
        //     }
        //    var oSchool=new JSONModel(school);
        //    this.getView().setModel(oSchool);
        //    this.getView().setModel(oSchool,"sSchool");





    //    var oList= new JSONModel();
    //    this.getView().setModel(oList, "listBind")
    //    this._listBinding(); 
       
       



    //    task of binding & tasks on it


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


        // 


        // 1st task on 18/02

        onRowClick: function(oEvent){
            // console.log("hiiiiii")
            var oItem = oEvent.getParameter("listItem");
            var oContext = oItem.getBindingContext("employeeData");
            var oData = oContext.getObject();
            this.getView().getModel("employeeData2").setData(oData)
            

        },


        
    

   



//  17/02

//         _listBinding: function(){

//             var pProducts={
//                       "Invoices": [
//         {
//             "ProductName": "Pineapple",
//             "Quantity": 21,
//             "ExtendedPrice": 87.2,
//             "ShipperName": "Fun Inc.",
//             "ShippedDate": "2015-04-01T00:00:00",
//             "Status": "A"
//         },
//         {
//             "ProductName": "Milk",
//             "Quantity": 4,
//             "ExtendedPrice": 10,
//             "ShipperName": "ACME",
//             "ShippedDate": "2015-02-18T00:00:00",
//             "Status": "B"
//         },
//         {
//             "ProductName": "Canned Beans",
//             "Quantity": 3,
//             "ExtendedPrice": 6.85,
//             "ShipperName": "ACME",
//             "ShippedDate": "2015-03-02T00:00:00",
//             "Status": "B"
//         },
//         {
//             "ProductName": "Salad",
//             "Quantity": 2,
//             "ExtendedPrice": 8.8,
//             "ShipperName": "ACME",
//             "ShippedDate": "2015-04-12T00:00:00",
//             "Status": "C"
//         },
//         {
//             "ProductName": "Bread",
//             "Quantity": 1,
//             "ExtendedPrice": 2.71,
//             "ShipperName": "Fun Inc.",
//             "ShippedDate": "2015-01-27T00:00:00",
//             "Status": "A"
//         }
//     ]

// }
//         this.getView().getModel("listBind").setData(pProducts);

    // }





        // onPress:function(){

        //     var oView = this.getView();

        //     var empId = oView.byId("empID").getValue();
        //     var firstName = oView.byId("Fname").getValue();
        //     var lastName = oView.byId("lName").getValue();
        //     var email = oView.byId("email").getValue();
        //     var phone = oView.byId("phoneNo").getValue();
        //     var gender = oView.byId("gender");
        //     var department = oView.byId("department");
        //     var doj = oView.byId("DOJ").getValue();
        //     var active = oView.byId("active");

        //     var aEmp = {
        //         "EmpID": empId,
        //         "LastName": firstName,
        //         "FirstName":lastName,
        //         "Email":email,
        //         "Phone":phone,
        //         "Gender": gender,
        //         "Department": department,
        //         "DOJ": doj,
        //         "Active":active,
        //     }

        //     var aEmployees = oView.getModel("empModel").setProperty("/Employees", aEmp);
        //     // this.getView().getModel("empModel").setProperty("/Employees",aEmployees);
        
        // },




    });
});