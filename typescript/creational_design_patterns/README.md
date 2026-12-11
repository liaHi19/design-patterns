## The singleton design pattern is a creational design pattern that lets you ensure that class has only one instance, while providing a global access to this instance

When to use the Singleton Pattern

1. Global Variables: If you notice that you're using global to keep some data that accessible by many different parts of your system, a Singleton might be an appropriate way to encapsulate that.
2. Repeated Initialization: If your code includes repeated, expensive initialization of the same thing(like reading configuration data from a file, setting up database connection), it might be a good idea to use a Singleton to do this only once and then provide the result to rest of your system.
3. Multiple Access, Single Control: If several parts of your system are accessing and potentially modifying a shared resource, such as a data cache or a system-wide configuration, it could be a code smell that Singleton pattern would be beneficial to encapsulate access to that resource.
4. Non-uniform Access. If your system consists an entity that is accessed in non-uniform or inconsistent ways across the system, encapsulating that entity into Singleton can make its use more predictable and manageable.
5. Duplicate Instances: If you observe that your system is generating multiple instances of object, and each of those instances is identical and they do not maintain distinct state, you may want to consider the Singleton pattern. This could be the case if you're managing a resource that should have a single point of control, such as a print spooler or a device driver object.
6. Excessive Parameters. If you're passing an instance of an object through several layers of your program just to make it available to deeply nested component, consider whether this might be a sign that the object could be a Singleton.

## Caveats of singleton pattern

- Global State (leads to shared state and increase coupling)
- Testing Difficulty (Preserved state between tests can cause unexpected results)
- Concurrency Issues (Need to ensure thread-safety in multi-threaded environments)
- Subclassing (Difficult to subclass due to static methods and semantics of inheritance)
- Overuse and Misuse (Can lead to problems with tight coupling and difficulties in testing)
- Memory Management (Singleton instance remains in memory until application is shut down)

## The Prototype Pattern is a creational design pattern that allows cloning objects even complex ones, without coupling to their specific classes. All prototype classes have a common interface that makes it possible to copy objects even if their concrete classes are unknown. Prototype objects can produce full copies since objects of the same class can access each other's.

Prototype pattern is typically used when creating a new object instance is more costly than copying an existing one, or when the system needs to be independent of how its products are created, composed and represented.

the Prototype pattern could be appropriate:

1.  Complex Object Creation: If you have a system where object creation is complex (due to complex initialization, large numbers of attributes, or other factors) and you find that many similar objects need to be created, the Prototype pattern could be useful. Instead of repeating the complex construction process for each new object, you could clone a prototype.

2.  Similar Object Instances: If you need multiple objects that similar (but not identical) to an existing instance, you might consider the Prototype pattern. After cloning the object, you can modify the clone to achieve the necessary differences.

3.  Hight Cost of Object Creation: If you have a situation where creating each object from scratch is expensive in terms of memory or CPU (for example, if creating an object involves a database query), using the Prototype pattern allows you to clone a pre-loaded object, which can be more efficient.

4.  Dynamic Typing or Run-time Configuration: If the exact type or state of objects your system needs can only be determined at runtime, the Prototype pattern could be useful. Instead of hard-coding your system to create specific types of objects, it can work with any object that follows the prototype interface.

5.  Preserving Historical States: If you are creating an application where you need to save the state of an object and be able to go back to it later (for example, for an undo feature in text editor or for a save/load game feature), the Prototype pattern can help. By saving each step as a prototype, you can clone the prototype to restore a previous state.

6.  Large Object Graphs: If your application works with large object graphs (for example, complex data structures), and if a user's action might result in a small change to the graph, it can be more efficient to clone the entire graph and modify the clone rather than recreating the graph for each action.

## Caveats of the Prototype pattern

- shallow vs deep copying
- resource-intensive operations
- tight coupling

## The Builder pattern is a creational design pattern that lets you construct complex objects step by step.

Advantages of Using the Builder Pattern:

1. Fluent Interface - In TypeScript, builders can be used to create a fluent interface. This makes the client code more readable and easy to write. It's specially useful when constructing complex objects step by step.

2. Separation of Construction Logic and Business Logic - The Builder pattern separates the construction of an object from its representation. In the given example, the logic for building a Product (adding parts and assembling it) is encapsulated within ConcreteBuilder1 class. This keeps the client code (which might be in the Director class or elsewhere) focused on the business logic and not distracted by the intricacies of object construction.

3. Different Representations - By using different ConcreteBuilder classes, you can create different representations of the product without changing the client code. This is because the client code interacts only with the abstract Builder interface and is thus decoupled from the specific classes of objects being created.

4. Increased Object Integrity - The Builder pattern helps in constructing an object step-by-step, verifying each step before proceeding to the next one. This process can ensure the object constructed is always valid, which leads to higher data integrity.

5. Immutability - Once the object has been constructed, it's often returned as an immutable object. Immutability has many advantages including, simplicity (since immutable objects can be easily shared or cached), safety (since they can't be changed once created) and it aids in writing cleaner code.

6. Reduced Parameter Complexity - Builder pattern is a great way to mitigate the telescoping constructor issue where a constructor with too many parameters becomes hard to manage and understand. Using a Builder pattern you provide a clear and fluent interface to set the required parameters.

7. Easier to extend - If you want to add a new feature to the product, you don't need to modify the Director or the client code, but you can extend the Builder class to add this feature. This makes the system easier to extend and maintain.

## Caveats of the Builder pattern

- increased complexity (involves additional abstraction layer and more classes)
- additional code (can result in significant code addition)
- runtime errors (lack of built-in compile-time checks)
- mutability concerns (issues handling mutable objects)
- refactoring difficulties (requires updating builder on class changes)
- performance (more steps, more computational resources)
- documentation (extra complexity mandates good documentation)

## The Factory pattern is a type of creational design pattern that provides an interface for creating objects in a superclass, but allows subclasses to alter the type of objects that will be created

The factory method pattern is often used in situations where a class cannot anticipate the type of objects it needs to create.
Here are some signs that might indicate that a Factory Method pattern could be appropriate:

1. Uncertain Object Types: If your software is supposed to create different types of objects, and you don't know what these objects will be until runtime, you may need a Factory Method.

2. Similar Classes: If you're dealing with large number of classes that share a common superclass and you often need to instantiate one of these classes, but you don't know ahead of time which one you'll need to instantiate, a Factory method can be useful

3. Pluggability and Flexibility: If you are developing a library and want to provide a way for users to extend your library with their own classes, a Factory Method can provide a standardized way for users to plug in their own classes.

4. Replacing Direct Object Construction: If you see code that's directly constructing instances of a class, this might be a code smell suggesting that a Factory Method could be used. Directly constructing objects can make code more brittle, harder to test, less flexible.

5. Complexity Hiding: When object creation is complex or involves a lot of logic(for example, setting up and connecting several different objects), a Factory Method can hide this complexity and provide simpler interface for object creation.

6. Conditional Object Creation: If your code involves conditional creation of objects based on certain parameters or environmental conditions, a Factory Method can encapsulate this conditional logic and make your code easier to read and maintain.

## Caveats of Factory Pattern

- Increased Complexity(Involves additional abstraction and more classes)
- Refactoring Challenge(Difficult to introduce in large existing codebase)
- Hidden Types (Actual object type can be obscured)
- Increased Number of Classes (More classes can complicate code management)
- Testing(Complexity in testing due to factory setup)

## Abstract Factory is a creational design pattern that provides an interface for creating families of related or dependent objects without specifying their concrete classes.

The Abstract Factory Pattern is typically used when a system needs to be independent from way the objects it creates are generated or it needs to work with multiple types of objects.

Here are some indicators that might suggest the Abstract Factory pattern could be appropriate:

1. Interrelated Dependencies: If you have a family of related products and you need to ensure that a client always uses objects that belong together, you might consider the Abstract Factory pattern. The pattern allows you to enforce constraint automatically.

2. Switching Product Families: If you need to provide a way to swap out entire "families" of objects, an Abstract Factory can make this easier. For example, you system could support multiple look-and-feel standards (like different widget styles), and you want to allow switching between them.

3. Encapsulating Complex Creation Logic: If creating an object involves a complex process that has dependencies on other objects or on some configuration, encapsulating this process in an Abstract Factory can make your code easier to read and maintain.

4. Isolating Concrete Classes: if you want to isolate the concrete classes used in your application from the code that constructs the objects, an Abstract Factory can help. The factory encapsulates the responsibility and the process of creating product objects, and it isolates clients from implementation details.

5. Consistent Object Creation: If your code has dependencies on specific types of objects that need to be created together and you want to enforce consistency, Abstract Factory is a good choice.

6. Supporting Multiple Architecture: If your software needs to run in different environments that require different implementations of a set of related objects, Abstract Factory allows you to encapsulate these differences and make your software more flexible and adaptable.

## Comparing Factory And Abstract Factory

The Factory Method and Abstract Factory design pattern are both creational design patterns that deal with the problem of creating objects without specifying the exact class of the object that will be created. However, they solve this problem in different ways and their use cases differ.

## Factory Method Pattern:

- Factory methods deals with the problem of creating objects without specifying the exact class of object that will be created.
- It provides a simple decision making class that returns one of several possible subclasses of an abstract base class depending on the data that are provided.
- It's about creating products which are related by a common theme.
- It relies on inheritance as it is typically implemented in a subclass selecting which class to instantiate.
- Use the Factory Method pattern when you don't know beforehand the exact types and dependencies of the classes your code should work with.

## Abstract Factory Pattern:

- Abstract Factory is a super-set of Factory method pattern. It's like factory of factories.
- It provides an interface for creating families of related or dependent objects without specifying their concrete classes.
- It returns the factory of classes. Thus, the Abstract Factory is the interface to create factory classes.
- It encapsulates a group of individual factories with a common goal.
- Abstract Factory relies on object composition, as object creation is implemented in methods exposed in the factory interface.
- Use the Abstract Factory pattern when your code needs to work with various families of related products, but you don't want it to depend on the concrete classes of those products - they might be unknown beforehand or you simply want to allow for future extensibility.

## Caveats of an Abstract Factory:

- Increased Complexity (Involves additional abstraction and more classes)
- Modifying Product Families (Changes to the factory interface affects all factory implementations)
- Code Maintenance (Maintenance can become cumbersome as the number of products increases)
- Dependency (Client code becomes dependent on the factory interface)
- Difficulty of Unit Testing(Coupling of multiple products makes individual product testing harder)
