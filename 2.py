class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def display_person_details(self):
        print("Name:", self.name)
        print("Age:", self.age)


class Employee:
    def __init__(self, employee_id, salary):
        self.employee_id = employee_id
        self.salary = salary

    def display_employee_details(self):
        print("Employee ID:", self.employee_id)
        print("Salary:", self.salary)


class Manager(Person, Employee):
    def __init__(self, name, age, employee_id, salary, department):
        Person.__init__(self, name, age)
        Employee.__init__(self, employee_id, salary)
        self.department = department

    def display_manager_details(self):
        self.display_person_details()
        self.display_employee_details()
        print("Department:", self.department)


# Example
m = Manager("Rahul", 25, 101, 50000, "IT")
m.display_manager_details()
