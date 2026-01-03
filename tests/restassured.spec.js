import { readFileSync } from 'fs';

// Read JSON file
const content = readFileSync('rest.json','utf-8');

// convert json to object
const data = JSON.parse(content);

// print name
console.log('Employee Name',data.empname);

// print skills
// console.log('skills:');
// (let skill of data.skills){
//     console.log('#',skill);  
// }
// for(let skill of data.skills){
//     if(skill=="java"){                       
//         console.log("yes");    
//     }
// }

for(let skill of data.skills){
    if(skill=="java"){                       
        console.log("yes");
    }
}



// find mobile number 
let mobile = null;
for(let phone of data.phone){
    if(phone.mobile){
        mobile = phone.mobile;
    }
}
// print mobile number
console.log('Mobile Number : ',mobile);


