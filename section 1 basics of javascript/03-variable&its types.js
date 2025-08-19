  /** 
  * Features           |     var        |    let       |    const
  * scope              |     Function   |    Block     |    Block
  * Reassignable       |     Yes        |    Yes       |    No
  * Redeclaration      |     Yes        |    No        |    No
  * Hosting            |     Yes        |    yes(NI)   |    Yes(NI)
  *                   
  *NI-->Not Initialized
  *
  * For let and const-->Hosting is allowed but
  * uninitialized means it lead to temporal dead Zone.
  * 
  */

  //automatically-->used upto version ES-5
  a=10;
  b=20;
  console.log(a);
  console.log(b);

  //var--->used upto version ES-5
  var a1=35;
  var a2=45;
  console.log(a1);
  console.log(a2);

  //let--->Used from version Es-6
  let name="max"
  let age=22;
  console.log(name1);
  console.log(age);



    //const---->Used From version Es-6


  const PI=3.14;
  const API_KEY="kavya@6789$"
  console.log(PI);
  console.log(API_KEY);

  /**
   * Most frequently used variable in javascript is const
   */
  