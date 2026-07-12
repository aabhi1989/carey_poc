import {useState, useEffect, useRef } from 'react';
import { Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TextField, Button, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import './Reservations.css';

const Reservations = () => {

  const [reservations, setReservations] = useState([]);
  const [filteredReservations, setFilteredReservations] = useState([]);
  const [search, setSearch] = useState('');
  const [sortedBy, setSortedValue] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [statuseBtns, setStatuseBtns] = useState([
    { label: 'All', value: 'All', count: 0 },
    { label: 'Upcoming', value: 'upcoming', count: 0 },
    { label: 'Completed', value: 'completed', count: 0 },
    { label: 'Cancelled', value: 'cancelled', count: 0 }
  ]);

  const [currentPage, setCurrentPage] = useState(1); 
  const [reservationPerPage] = useState(5); 

  const [timerValue, setTimerValue] = useState(0);
  const [timerFlag, setTimerFlag] = useState(false);
  // const [timerStore, setTimerStore] = useState(0);

  const tableHeadData = ['Reservation Number', 'Pickup Point', 'Time', 'Date', 'Status'];

  useEffect(() => {
    const reservationData = [
      { reservationNumber: 1, pickupPoint: 'Station A New york', time: '11:00', date: '2024-10-08', status: 'upcoming' },
      { reservationNumber: 2, pickupPoint: 'Station B New York', time: '12:00', date: '2024-10-08', status: 'upcoming' },
      { reservationNumber: 3, pickupPoint: 'Station C New York', time: '13:00', date: '2024-10-08', status: 'upcoming' },
      { reservationNumber: 4, pickupPoint: 'Station D New York', time: '10:00', date: '2024-10-06', status: 'completed' },
      { reservationNumber: 5, pickupPoint: 'Station E New York', time: '09:00', date: '2024-10-06', status: 'completed' },
      { reservationNumber: 6, pickupPoint: 'Station F New York', time: '17:00', date: '2024-10-04', status: 'cancelled' },
      { reservationNumber: 7, pickupPoint: 'Station G New York', time: '18:00', date: '2024-10-04', status: 'cancelled' },
    ];
    
    setReservations(reservationData);
    setFilteredReservations(reservationData);
  }, []); 

  useEffect(() => {
    const statusCounts = reservations.reduce(
      (acc, ticket) => {
        acc[ticket.status] = (acc[ticket.status] || 0) + 1;
        return acc;
      },
      { upcoming: 0, completed: 0, cancelled: 0 }
    );

    const updatedStatuseBtns = statuseBtns.map((status) => {
      if (status.value === 'All') {
        return { ...status, count: reservations.length };
      }
      return { ...status, count: statusCounts[status.value] || 0 };
    });

    setStatuseBtns(updatedStatuseBtns);
  }, [reservations, statuseBtns]);


  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    if(value ===''){
      const statusResults = reservations.filter(ticket => ticket.status === statusFilter);
      setFilteredReservations(statusResults);
    } else {
   
      const searchResult = filteredReservations.filter((ticket) => 
          ticket.reservationNumber.toString().includes(value) || 
          ticket.pickupPoint.toLowerCase().includes(value));
      setFilteredReservations(searchResult);
   
  }
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);

      if (status === 'All') {
        setFilteredReservations(reservations);
      } else {
        const statusResults = reservations.filter(ticket => ticket.status === status);
        setFilteredReservations(statusResults);
      }
 
  };

  const handleSort = (e) => {
    const selectedValue = e.target.value;
    setSortedValue(selectedValue);
    // setFilteredReservations(sortedReservations);
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const totalPages = Math.ceil(filteredReservations.length / reservationPerPage);

  const indexOfLastReservation = currentPage * reservationPerPage;
  const indexOfFirstReservation = indexOfLastReservation - reservationPerPage;
  const timerCount = useRef(null);
  const currentReservation = filteredReservations.slice(indexOfFirstReservation, indexOfLastReservation);
  useEffect(() => {
    if(timerFlag){
      timerCount.current =  setInterval(() => {
        setTimerValue(prev => prev +1);
      }, 1000);
    } else {
      clearInterval(timerCount.current);
    }
    return () => clearInterval(timerCount.current);
  }, [timerValue, timerFlag]);

  const startTimer = () => {
      setTimerFlag(true);
  };
  const pauseTimer = () => { setTimerFlag(false);}; 

  return (
  <div className='reservation_page'>
    <div className='resP'>
    <h2 className='leftAlign'>
      Reservation List
    </h2>
    <div className='timeBox'>{timerValue}</div>
    </div>
    <Container className='list_container reservation_container'>
      <div className='search_row'>
        <TextField 
          variant="outlined"
          label=""
          placeholder='Search'
          value={search}
          onChange={handleSearch}
          fullWidth
          margin="normal"
        />
        <FormControl fullWidth className='select_box'>
        <InputLabel id="demo-simple-select-label">Sort By</InputLabel>
        <Select
          value={sortedBy}
          onChange={handleSort}
          fullWidth
          label="Sort by"
          variant="outlined"
          className='dropDown_sort'
        >
          <MenuItem value="lastUsed">Last Used</MenuItem>
        </Select>
        </FormControl>
      </div>

      <div className='buttons_row'>
        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
          {statuseBtns.map(status => (
            <Button
              key={status.value}
              variant={statusFilter === status.value ? "contained" : "outlined"}
              onClick={() => handleStatusFilter(status.value)}
              className='statusButtons'
            >
              {`${status.count} ${status.label}`}
            </Button>
          ))}
          <button onClick={startTimer}>start</button>
          <button onClick={pauseTimer}>pause</button>
        </div>
        
      </div>
     
      
      <div className='table_page'>
        <TableContainer component={Paper} style={{ marginTop: '20px' }}>  
            <Table>
            <TableHead>
              <TableRow>
                {tableHeadData.map((headText, headIndex) => (
                  <TableCell className="columnHead" key={headIndex}>{headText}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              { currentReservation && (currentReservation.map(ticket => (
                <TableRow key={ticket.reservationNumber}>
                  <TableCell>{ticket.reservationNumber}</TableCell>
                  <TableCell>{ticket.pickupPoint}</TableCell>
                  <TableCell>{ticket.time}</TableCell>
                  <TableCell>{ticket.date}</TableCell>
                  <TableCell>{ticket.status}</TableCell>
                </TableRow>
              )
            ))
          }
            </TableBody>
          </Table>
        </TableContainer>
        <div className='pagination_row'>
          <Stack spacing={2}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            size="small"
          />
          </Stack>
        </div>
      </div>

    </Container>
  </div>
);
};

export default Reservations;
