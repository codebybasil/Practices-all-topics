// ` 1. SHALLOW COPY `
console.log("===== SHALLOW COPY =====");

const user = {
    name: "Ali",
    age: 25,
    address: { city: "Karachi" }
};

// Way 1: Object.assign()
const shallow1 = Object.assign({}, user);
console.log("1. Object.assign():", shallow1);

// Way 2: Spread Operator
const shallow2 = { ...user };
console.log("2. Spread Operator:", shallow2);

shallow1.address.city = "Lahore";
console.log("Original city:", user.address.city); //-> Output: Lahore (changed)

// ` 2. DEEP COPY `
console.log("\n===== DEEP COPY =====");

const deep1 = structuredClone(user);
console.log("1. structuredClone():", deep1);

const deep2 = JSON.parse(JSON.stringify(user));
console.log("2. JSON.parse(JSON.stringify()):", deep2);

deep1.address.city = "Islamabad";
console.log("Original city:", user.address.city); //-> Output: Lahore (not changed)

// ` 3. OBJECT METHODS `
console.log("\n===== OBJECT METHODS =====");

const student = { name: "Fatima", age: 20 };

console.log("Keys:", Object.keys(student));
console.log("Values:", Object.values(student));
console.log("Entries:", Object.entries(student));

const frozen = Object.freeze({ brand: "Apple" });
console.log("Frozen:", frozen);

const sealed = Object.seal({ laptop: "Dell" });
sealed.laptop = "HP";
console.log("Sealed:", sealed);

const extra = { city: "Karachi" };
const merged = Object.assign({}, student, extra);
console.log("Merged:", merged);

// ` 4. CLOSURES `
console.log("\n===== CLOSURES =====");

function counter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const myCounter = counter();
console.log(myCounter()); // -> Output: 1
console.log(myCounter()); // -> Output: 2

function greeting(msg) {
    return function(name) {
        return msg + " " + name;
    };
}

const hello = greeting("Assalam-o-Alaikum");
console.log(hello("Hasan"));

// ` 5. MAP `
console.log("\n===== MAP =====");

const map = new Map();
map.set("name", "Hussain");
map.set("age", 25);
console.log("Map:", map);
console.log("Get name:", map.get("name"));
console.log("Has age:", map.has("age"));
map.delete("age");
console.log("After delete:", map);

const map2 = new Map([["a", 1], ["b", 2]]);
map2.clear();
console.log("After clear:", map2);

// ` 6. SET `
console.log("\n===== SET =====");

const set = new Set();
set.add(1);
set.add(2);
set.add(2);
set.add(3);
console.log("Set:", set);
console.log("Has 2:", set.has(2));
set.delete(2);
console.log("After delete:", set);

const set2 = new Set(["a", "b", "c"]);
set2.clear();
console.log("After clear:", set2);

const nums = [1, 2, 2, 3];
const unique = [...new Set(nums)];
console.log("Unique:", unique);

// ` 7. PRACTICAL EXAMPLE `
console.log("\n===== PRACTICAL =====");

const data = new Map();

data.set(1, { name: "Ali", course: "BCA" });
data.set(2, { name: "Fatima", course: "MCA" });

console.log("Student 1:", data.get(1));
console.log("Student 2:", data.get(2));

for (let [id, info] of data) {
    console.log(`ID ${id}: ${info.name} - ${info.course}`);
}