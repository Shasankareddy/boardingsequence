// generator.js
// Expects records as array of objects: { Booking_ID: '101', Seats: 'A1,B1' }


function seatNumber(seat) {
// extract numeric part
const m = seat.match(/(\d+)/);
return m ? parseInt(m[0], 10) : 0;
}


function parseSeats(seatStr) {
if (!seatStr) return [];
return seatStr.split(',').map(s => s.trim()).filter(Boolean);
}


function getBoardingSequenceFromRecords(records) {
// Map each record to {id, maxSeat}
const arr = records.map(r => {
const id = r.Booking_ID || r.BookingId || r.booking_id || String(r['Booking_ID']);
const seats = parseSeats(r.Seats || r.Seat || r.SeatsList || '');
const maxSeat = seats.length ? Math.max(...seats.map(seatNumber)) : 0;
return { id: id, maxSeat };
});


// Sort descending by maxSeat, then ascending by numeric booking id (if possible)
arr.sort((a, b) => {
if (b.maxSeat !== a.maxSeat) return b.maxSeat - a.maxSeat;
// fallback: numeric compare of IDs when possible
const ai = parseInt(a.id, 10);
const bi = parseInt(b.id, 10);
if (!isNaN(ai) && !isNaN(bi)) return ai - bi;
return a.id.localeCompare(b.id);
});


return arr.map(x => x.id);
}


module.exports = { getBoardingSequenceFromRecords };