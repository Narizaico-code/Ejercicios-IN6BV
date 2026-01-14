/** var, length y const. Vamos a usar tipo length*/

var x = 10; /** --> Obsoleto por conflictos y es global*/
let y = "Hello, World!";
const z = 30;

if (true) {
    let y = 20; /** --> Reasignacion global */
    console.log(y); /** --> 20 */
}

console.log(y); /** --> 20 */