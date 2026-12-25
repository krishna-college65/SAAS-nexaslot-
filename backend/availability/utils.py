from datetime import datetime, timedelta


def generate_slots(opening_time, closing_time, duration=30):

    slots = []

    current = datetime.combine(
        datetime.today(),
        opening_time
    )

    end = datetime.combine(
        datetime.today(),
        closing_time
    )

    while current < end:

        slots.append(current.strftime("%H:%M"))

        current += timedelta(minutes=duration)

    return slots