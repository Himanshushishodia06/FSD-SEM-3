# Railway Ticket Booking GraphQL API

An in-memory GraphQL API built with Express.js, `express-graphql`, and
`graphql`. It supports nested train/passenger/booking fields, train search,
ticket booking, and cancellation. Changes reset when the server restarts.

## Install and run

From the repository root:

```text
cd Ass_4_Railway_Ticket_Booking_GraphQL
npm install
node Ass_4_server.js
```

Open **http://localhost:3000/graphql** to use GraphiQL. The API logs this URL
when it starts. Use the following examples in order to try the booking and
cancellation flows. The sample train `T303` starts with one seat, so the
successful booking below changes it to zero. Train `T202` starts with no seats
and is useful for the booking error example.

## Sample data

| ID | Train | Route | Available seats |
| --- | --- | --- | ---: |
| `T101` | Rajdhani Express | New Delhi → Mumbai Central | 4 |
| `T202` | Shatabdi Express | New Delhi → Chandigarh | 0 |
| `T303` | Vande Bharat Express | Mumbai Central → Ahmedabad | 1 |

Passengers include `P001` (Aisha Sharma, 29), `P002` (Rohan Mehta, 36), and
`P003` (Meera Kapoor, 22). The initial booking is `PNR000100` for Aisha on
train `T101`.

## GraphiQL operations

### 1. Search trains by route

Paste into GraphiQL:

```graphql
query SearchTrains {
  searchTrains(source: "new delhi", destination: "MUMBAI CENTRAL") {
    id
    trainNumber
    name
    source
    destination
    availableSeats
  }
}
```

Route matching is case-insensitive.

**Expected JSON:**

```json
{
  "data": {
    "searchTrains": [
      {
        "id": "T101",
        "trainNumber": "12951",
        "name": "Rajdhani Express",
        "source": "New Delhi",
        "destination": "Mumbai Central",
        "availableSeats": 4
      }
    ]
  }
}
```

A route with no matches returns `{"data":{"searchTrains":[]}}`.

### 2. Fetch a booking by PNR

Paste into GraphiQL:

```graphql
query FindBooking {
  bookingByPNR(pnr: "PNR000100") {
    pnr
    seatClass
    status
    train {
      id
      trainNumber
      name
      source
      destination
      availableSeats
    }
    passenger {
      id
      name
      age
      bookings {
        pnr
        seatClass
        status
      }
    }
  }
}
```

**Expected JSON:**

```json
{
  "data": {
    "bookingByPNR": {
      "pnr": "PNR000100",
      "seatClass": "AC_3",
      "status": "CONFIRMED",
      "train": {
        "id": "T101",
        "trainNumber": "12951",
        "name": "Rajdhani Express",
        "source": "New Delhi",
        "destination": "Mumbai Central",
        "availableSeats": 4
      },
      "passenger": {
        "id": "P001",
        "name": "Aisha Sharma",
        "age": 29,
        "bookings": [
          {
            "pnr": "PNR000100",
            "seatClass": "AC_3",
            "status": "CONFIRMED"
          }
        ]
      }
    }
  }
}
```

For an unknown PNR, for example `MISSING`, GraphQL returns an error and a
`null` booking:

```json
{
  "errors": [
    {
      "message": "Booking with PNR 'MISSING' not found",
      "locations": [{ "line": 2, "column": 3 }],
      "path": ["bookingByPNR"]
    }
  ],
  "data": { "bookingByPNR": null }
}
```

### 3. Book a ticket

Paste into GraphiQL. This consumes the one seat on `T303` and creates
`PNR000101`:

```graphql
mutation BookTicket {
  bookTicket(input: { trainId: "T303", passengerId: "P002", seatClass: AC_3 }) {
    pnr
    seatClass
    status
    train {
      id
      trainNumber
      name
      availableSeats
    }
    passenger {
      id
      name
      age
      bookings {
        pnr
        seatClass
        status
      }
    }
  }
}
```

**Expected JSON:**

```json
{
  "data": {
    "bookTicket": {
      "pnr": "PNR000101",
      "seatClass": "AC_3",
      "status": "CONFIRMED",
      "train": {
        "id": "T303",
        "trainNumber": "12028",
        "name": "Vande Bharat Express",
        "availableSeats": 0
      },
      "passenger": {
        "id": "P002",
        "name": "Rohan Mehta",
        "age": 36,
        "bookings": [
          {
            "pnr": "PNR000101",
            "seatClass": "AC_3",
            "status": "CONFIRMED"
          }
        ]
      }
    }
  }
}
```

To test no-seat validation, run:

```graphql
mutation BookWithoutSeats {
  bookTicket(input: { trainId: "T202", passengerId: "P002", seatClass: SLEEPER }) {
    pnr
  }
}
```

**Expected error JSON:**

```json
{
  "errors": [
    {
      "message": "No seats available on this train",
      "locations": [{ "line": 2, "column": 3 }],
      "path": ["bookTicket"]
    }
  ],
  "data": { "bookTicket": null }
}
```

### 4. Cancel a ticket

After creating the sample ticket above, paste into GraphiQL:

```graphql
mutation CancelTicket {
  cancelTicket(pnr: "PNR000101") {
    pnr
    seatClass
    status
    train {
      id
      name
      availableSeats
    }
    passenger {
      id
      name
      bookings {
        pnr
        status
      }
    }
  }
}
```

**Expected JSON:**

```json
{
  "data": {
    "cancelTicket": {
      "pnr": "PNR000101",
      "seatClass": "AC_3",
      "status": "CANCELLED",
      "train": {
        "id": "T303",
        "name": "Vande Bharat Express",
        "availableSeats": 1
      },
      "passenger": {
        "id": "P002",
        "name": "Rohan Mehta",
        "bookings": [
          {
            "pnr": "PNR000101",
            "status": "CANCELLED"
          }
        ]
      }
    }
  }
}
```

Running the same cancellation again returns:

```json
{
  "errors": [
    {
      "message": "Booking with PNR 'PNR000101' is already cancelled",
      "locations": [{ "line": 2, "column": 3 }],
      "path": ["cancelTicket"]
    }
  ],
  "data": { "cancelTicket": null }
}
```

Unknown trains, passengers, and cancellation PNRs also return GraphQL errors
with clear messages. For example, a PNR not present in the booking list returns
`Booking with PNR '<pnr>' not found`.
