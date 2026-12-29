def calculate_average_age(users):
    total = 0
    count = len(users)
    if count == 0:
        return 0
    for user in users:
        total += int(user["age"])
    return total / count


user_list = [
    {"name": "Ali", "age": 22},
    {"name": "Leyla", "age": 25},
    {"name": "Murad", "age": 20}
]
print("Average age:", calculate_average_age(user_list))