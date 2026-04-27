sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/Text"

], (Controller, JSONModel, MessageToast, Table, Text) => {
    "use strict";

    return Controller.extend("nm.project3.controller.View1", {

        // 1
                // onInit() {
                //     var sData={
                //        Students :[
                //             {"firstName":"sai","lastName":"snigdha","age":24,"marks":99,"DOB":"2001-05-23"},
                //             {"firstName":"bisal","lastName":"singh","age":24,"marks":98,"DOB":"2001-11-10"},
                //             {"firstName":"swasmit","lastName":"mohanty","age":24,"marks":88,"DOB":"2001-06-30"},
                //             {"firstName":"shuvankar","lastName":"pati","age":24,"marks":86,"DOB":"2001-04-30"},
                //             {"firstName":"sai","lastName":"prusty","age":21,"marks":19,"DOB":"2001-05-27"},
                //             {"firstName":"sai","lastName":"biswal","age":23,"marks":99,"DOB":"2004-06-24"},
                //             {"firstName":"sai","lastName":"dash","age":24,"marks":59,"DOB":"2002-02-27"},
                //             {"firstName":"sai","lastName":"acharaya","age":17,"marks":69,"DOB":"2003-04-12"},
                //             {"firstName":"shree","lastName":"tripathy","age":18,"marks":39,"DOB":"2004-09-22"},
                //             {"firstName":"shakya","lastName":"mohapatra","age":19,"marks":89,"DOB":"2006-07-11"}  
                //         ]
                //     };
                //     const std= new JSONModel(sData);
                //     this.getView().setModel(std,"studentModel");
                // },



        //         // 2

        //         onInit() {
        //         var empData = {
        //         Employees: [
        //             { name:"Sai",sal: 45333, height: 170, weight: 68 },
        //             { name:"Bisal",sal: 52000, height: 160, weight: 55 },
        //             { name:"Shuvankar",sal: 48000, height: 172, weight: 70 },
        //             { name:"Swasmit",sal: 60000, height: 165, weight: 58 },
        //             { name:"Shakya",sal: 55000, height: 175, weight: 75 },
        //             { name:"Suman",sal: 47000, height: 158, weight: 52 },
        //             { name:"Akansha",sal: 51000, height: 180, weight: 78 },
        //             { name:"Pratyusha",sal: 49000, height: 162, weight: 56 },
        //             { name:"Nisith",sal: 58000, height: 177, weight: 74 },
        //             { name:"Pooja",sal: 53000, height: 168, weight: 60 }
        //         ]
        //     };

        //     var empModel = new JSONModel(empData);
        //     this.getView().setModel(empModel);
        // },


        //  3

        // onInit(){

        //         var productData = {
        //             products: [
        //                 { name: "Laptop", category: "Electronics", price: 75000 },
        //                 { name: "Mobile Phone", category: "Electronics", price: 35000 },
        //                 { name: "Headphones", category: "Accessories", price: 2500 },
        //                 { name: "Backpack", category: "Bags", price: 1800 },
        //                 { name: "Smart Watch", category: "Wearables", price: 12000 }
        //             ]
        //         };

        //         var productModel = new JSONModel(productData);
        //         this.getView().setModel(productModel);
        // },

        // 5

        //  onInit(){
        //      var author={
        //         books:[
        //             {
        //              name:"See you Tomorrow",
        //              author:"Sidney Sheldon",
        //              genre:"Thriller",
        //              price:200,
        //              quantity:4
        //             },
        //             {
        //             name: "Wings of Fire",
        //             author: "A. P. J. Abdul Kalam",
        //             genre: "Biography",
        //             price: 300,
        //             quantity: "5"
        //         },
        //         {
        //             name: "Harry Potter",
        //             author: "J. K. Rowling",
        //             genre: "Fantasy",
        //             price: 400,
        //             quantity: "8"
        //         },
        //         {
        //             name: "Sherlock Holmes",
        //             author: "Arthur Conan Doyle",
        //             genre: "Mystery",
        //             price: 350,
        //             quantity: "3"
        //         }
        //         ]
        //      }

        //      var au= new JSONModel(author);
        //      this.getView().setModel(au);
        //  },




        // onPress:function(){
        //       var oFirstname= this.getView().byId("iput").getValue();
        //       var oLastname= this.getView().byId("iput2").getValue();

        //       var Sname= (oFirstname +" "+oLastname);

        //       this.getView().byId("input3").setValue(Sname);


        // }





        // 22
        // onInit(){
        //     var employeeDetails = {
        //         employees: [
        //             {
        //                 name: "Sidharth",
        //                 age: 23,
        //                 address: [
        //                     {
        //                         at: "Sangam"
        //                     },
        //                     {
        //                         at: "bbsr"
        //                     }
        //                 ]
        //             },
        //             {
        //                 name: "Sai",
        //                 age: 23,
        //                 address: [
        //                     {
        //                         at: "xy"
        //                     },
        //                     {
        //                         at: "ctk"
        //                     }
        //                 ]
        //             },
        //             {
        //                 name: "Ashish",
        //                 age: 23,
        //                 address: [
        //                     {
        //                         at: "xz"
        //                     },
        //                     {
        //                         at: "DU"
        //                     }
        //                 ]
        //             }
        //         ]
        //     };

        //     var empModel = new JSONModel(employeeDetails);
        //     this.getView().setModel(empModel,"appModel");
        //     console.log(this.getView().getModel('appModel').getData());

        //     var data=this.getView().getModel().getData();
        //     alert(data.employees[0].address[0].at)
        // },

        //  onClickButton: function(oEvent){
        //         console.log(oEvent);
        //         var empData= this.getView().getModel("appModel");
        //         var empData2= empData.getData();
        //         var empData3=empData2.employees[0].address[1].at;
        //         alert("address is:",empData3)
        //  },


       
       onInit(){

       },

        // onInput: function (oEvent) {
            //  var onUse= this.getView().byId("input1").getValue();
            //  if(onUse === "-"){
            //     alert("cannot use - symbol")
            //  }else{
            //      MessageToast.show("submitted")
            //  }





        //     console.log(oEvent)


            
        //     console.log(oEvent);
        //     var inputValue= oEvent.getParameters('value');
        //     if(inputValue.value.includes('-')){
        //         alert("negative");
        //     }else{

        //     }

        // }


        onInput: function(oEvent){
            // console.log(oEvent);
            var inputValue=oEvent.getParameters('value');
            if(inputValue.value.includes('-')){
                alert(" you cannot use negative symbol")
            }else{

            }


        }


    });
});