"use strict";
let arr = ["", 2];
var GenderEnum;
(function (GenderEnum) {
    GenderEnum["MALE"] = "male";
    GenderEnum["FEMALE"] = "female";
})(GenderEnum || (GenderEnum = {}));
let user = {
    userName: {
        firstName: "Abdallah",
        lastName: "Ghazal",
    },
    age: 21,
    isAdmin: true,
    skills: ["frontend", "backend"],
};
let user2 = {
    userName: {
        firstName: "Abdallah",
        lastName: "Ghazal",
    },
    age: 21,
    isAdmin: true,
    skills: ["frontend", "backend"],
    gender: GenderEnum.MALE,
};
console.log(user2);
