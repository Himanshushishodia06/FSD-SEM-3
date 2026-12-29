const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
    GraphQLEnumType,
    GraphQLID,
    GraphQLInputObjectType,
    GraphQLInt,
    GraphQLList,
    GraphQLNonNull,
    GraphQLObjectType,
    GraphQLSchema,
    GraphQLString
} = require('graphql');

const app = express();
const port = Number(process.env.PORT) || 3000;

const trains = [
    {
        id: 'T101',
        trainNumber: '12951',
        name: 'Rajdhani Express',
        source: 'New Delhi',
        destination: 'Mumbai Central',
        availableSeats: 4
    },
    {
        id: 'T202',
        trainNumber: '12045',
        name: 'Shatabdi Express',
        source: 'New Delhi',
        destination: 'Chandigarh',
        availableSeats: 0
    },
    {
        id: 'T303',
        trainNumber: '12028',
        name: 'Vande Bharat Express',
        source: 'Mumbai Central',
        destination: 'Ahmedabad',
        availableSeats: 1
    }
];

const passengers = [
    { id: 'P001', name: 'Aisha Sharma', age: 29 },
    { id: 'P002', name: 'Rohan Mehta', age: 36 },
    { id: 'P003', name: 'Meera Kapoor', age: 22 }
];

const bookings = [
    {
        pnr: 'PNR000100',
        trainId: 'T101',
        passengerId: 'P001',
        seatClass: 'AC_3',
        status: 'CONFIRMED'
    }
];
let nextPnrNumber = 101;

const SeatClassType = new GraphQLEnumType({
    name: 'SeatClass',
    values: {
        SLEEPER: { value: 'SLEEPER' },
        AC_3: { value: 'AC_3' },
        AC_2: { value: 'AC_2' }
    }
});

const TrainType = new GraphQLObjectType({
    name: 'Train',
    fields: {
        id: { type: new GraphQLNonNull(GraphQLID) },
        trainNumber: { type: new GraphQLNonNull(GraphQLString) },
        name: { type: new GraphQLNonNull(GraphQLString) },
        source: { type: new GraphQLNonNull(GraphQLString) },
        destination: { type: new GraphQLNonNull(GraphQLString) },
        availableSeats: { type: new GraphQLNonNull(GraphQLInt) }
    }
});

let BookingType;

const PassengerType = new GraphQLObjectType({
    name: 'Passenger',
    fields: () => ({
        id: { type: new GraphQLNonNull(GraphQLID) },
        name: { type: new GraphQLNonNull(GraphQLString) },
        age: { type: new GraphQLNonNull(GraphQLInt) },
        bookings: {
            type: new GraphQLNonNull(
                new GraphQLList(new GraphQLNonNull(BookingType))
            ),
            resolve: (passenger) => bookings.filter(
                (booking) => booking.passengerId === passenger.id
            )
        }
    })
});

BookingType = new GraphQLObjectType({
    name: 'Booking',
    fields: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
        train: {
            type: new GraphQLNonNull(TrainType),
            resolve: (booking) => trains.find((train) => train.id === booking.trainId)
        },
        passenger: {
            type: new GraphQLNonNull(PassengerType),
            resolve: (booking) => passengers.find(
                (passenger) => passenger.id === booking.passengerId
            )
        },
        seatClass: { type: new GraphQLNonNull(SeatClassType) },
        status: { type: new GraphQLNonNull(GraphQLString) }
    }
});

const BookingInputType = new GraphQLInputObjectType({
    name: 'BookingInput',
    fields: {
        trainId: { type: new GraphQLNonNull(GraphQLID) },
        passengerId: { type: new GraphQLNonNull(GraphQLID) },
        seatClass: { type: new GraphQLNonNull(SeatClassType) }
    }
});

function createPnr() {
    let pnr;
    do {
        pnr = `PNR${String(nextPnrNumber++).padStart(6, '0')}`;
    } while (bookings.some((booking) => booking.pnr === pnr));
    return pnr;
}

const QueryType = new GraphQLObjectType({
    name: 'Query',
    fields: {
        searchTrains: {
            type: new GraphQLNonNull(
                new GraphQLList(new GraphQLNonNull(TrainType))
            ),
            args: {
                source: { type: new GraphQLNonNull(GraphQLString) },
                destination: { type: new GraphQLNonNull(GraphQLString) }
            },
            resolve: (root, { source, destination }) => {
                const requestedSource = source.trim().toLowerCase();
                const requestedDestination = destination.trim().toLowerCase();
                return trains.filter(
                    (train) => train.source.toLowerCase() === requestedSource
                        && train.destination.toLowerCase() === requestedDestination
                );
            }
        },
        bookingByPNR: {
            type: BookingType,
            args: {
                pnr: { type: new GraphQLNonNull(GraphQLString) }
            },
            resolve: (root, { pnr }) => {
                const booking = bookings.find((item) => item.pnr === pnr);
                if (!booking) {
                    throw new Error(`Booking with PNR '${pnr}' not found`);
                }
                return booking;
            }
        }
    }
});

const MutationType = new GraphQLObjectType({
    name: 'Mutation',
    fields: {
        bookTicket: {
            type: BookingType,
            args: {
                input: { type: new GraphQLNonNull(BookingInputType) }
            },
            resolve: (root, { input }) => {
                const train = trains.find((item) => item.id === input.trainId);
                if (!train) {
                    throw new Error(`Train with ID '${input.trainId}' not found`);
                }

                const passenger = passengers.find(
                    (item) => item.id === input.passengerId
                );
                if (!passenger) {
                    throw new Error(`Passenger with ID '${input.passengerId}' not found`);
                }

                if (train.availableSeats <= 0) {
                    throw new Error('No seats available on this train');
                }

                train.availableSeats -= 1;
                const booking = {
                    pnr: createPnr(),
                    trainId: train.id,
                    passengerId: passenger.id,
                    seatClass: input.seatClass,
                    status: 'CONFIRMED'
                };
                bookings.push(booking);
                return booking;
            }
        },
        cancelTicket: {
            type: BookingType,
            args: {
                pnr: { type: new GraphQLNonNull(GraphQLString) }
            },
            resolve: (root, { pnr }) => {
                const booking = bookings.find((item) => item.pnr === pnr);
                if (!booking) {
                    throw new Error(`Booking with PNR '${pnr}' not found`);
                }

                if (booking.status === 'CANCELLED') {
                    throw new Error(`Booking with PNR '${pnr}' is already cancelled`);
                }

                const train = trains.find((item) => item.id === booking.trainId);
                if (!train) {
                    throw new Error(`Train with ID '${booking.trainId}' not found`);
                }

                booking.status = 'CANCELLED';
                train.availableSeats += 1;
                return booking;
            }
        }
    }
});

const schema = new GraphQLSchema({
    query: QueryType,
    mutation: MutationType
});

app.use(express.json());
app.use(
    '/graphql',
    graphqlHTTP({
        schema,
        graphiql: true
    })
);

if (require.main === module) {
    app.listen(port, () => {
        console.log(`GraphiQL is available at http://localhost:${port}/graphql`);
    });
}

module.exports = app;
