interface UserDetails {
  name: string;
  age: number;
  email: string;
}
interface Prototype {
  clone(): Prototype;
  getUserDetails(): UserDetails;
}

class ConcretePrototype implements Prototype {
  constructor(private user: UserDetails) {}
  public clone(): Prototype {
    const clone = Object.create(this);
    clone.user = { ...this.user };
    return clone;
  }

  public getUserDetails(): UserDetails {
    return this.user;
  }
}

const user1 = new ConcretePrototype({
  name: "Natalia",
  age: 34,
  email: "myemail",
});

const user2 = user1.clone();

if (user1 === user2) {
  console.log("The same reference");
} else {
  console.log("The different references");
}
