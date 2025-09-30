import java.util.ArrayList;
import java.util.List;

class Employee {
    String name;
    int salary;
    public Employee(String name, int salary) {
        this.name = name;
        this.salary = salary;
    }

    @Override
    public String toString() {
        return "Employee [name=" + name + ", salary=" + salary + "]";
    }
    
}


class Main {
    public static void main(String[] args) {

        List<Employee> emps = new ArrayList<>();

        emps.add(new Employee("Omkar", 25000));
        emps.add(new Employee("Tanu", 27000));

        // System.out.println(emps);

        // emps.forEach(System.out::println);

        // List<Employee> highsalariedemps = emps.stream().filter(e -> e.salary > 25000).toList();

        List<Employee> searched = emps.stream().filter(e -> e.name.equals("Om")).toList();

        System.out.println(searched);

        // System.out.println(highsalariedemps);

        

        // System.out.println(emps.stream().map(emp -> emp.salary).reduce(0, (t, x) -> t + x));


        // int total_salary = emps.stream()
        //         .map(emp -> emp.salary)            // extract salary
        //         .reduce(0, (a, b) -> a + b);
    }
}