The singleton design pattern is a creational design pattern that lets you ensure that class has only one instance, while providing a global access to this instance
When to use the Singleton Pattern

1. Global Variables: If you notice that you're using global to keep some data that accessible by many different parts of your system, a Singleton might be an appropriate way to encapsulate that.
2. Repeated Initialization: If your code includes repeated, expensive initialization of the same thing(like reading configuration data from a file, setting up database connection), it might be a good idea to use a Singleton to do this only once and then provide the result to rest of your system.
3. Multiple Access, Single Control: If several parts of your system are accessing and potentially modifying a shared resource, such as a data cache or a system-wide configuration, it could be a code smell that Singleton pattern would be beneficial to encapsulate access to that resource.
4. Non-uniform Access. If your system consists an entity that is accessed in non-uniform or inconsistent ways across the system, encapsulating that entity into Singleton can make its use more predictable and manageable.
5. Duplicate Instances: If you observe that your system is generating multiple instances of object, and each of those instances is identical and they do not maintain distinct state, you may want to consider the Singleton pattern. This could be the case if you're managing a resource that should have a single point of control, such as a print spooler or a device driver object.
6. Excessive Parameters. If you're passing an instance of an object through several layers of your program just to make it available to deeply nested component, consider whether this might be a sign that the object could be a Singleton.

## Caveats

- Global State (leads to shared state and increase coupling)
- Testing Difficulty (Preserved state between tests can cause unexpected results)
- Concurrency Issues (Need to ensure thread-safety in multi-threaded environments)
- Subclassing (Difficult to subclass due to static methods and semantics of inheritance)
- Overuse and Misuse (Can lead to problems with tight coupling and difficulties in testing)
- Memory Management (Singleton instance remains in memory until application is shut down)
