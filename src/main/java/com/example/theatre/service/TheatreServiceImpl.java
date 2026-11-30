package com.example.theatre.service;

import com.example.theatre.dto.TheatreBookingDTO;
import com.example.theatre.entity.TheatreBooking;
import com.example.theatre.exception.ResourceNotFoundException;
import com.example.theatre.repository.TheatreRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class TheatreServiceImpl implements TheatreService {
    private final TheatreRepository repository;

    public TheatreServiceImpl(TheatreRepository repository) {
        this.repository = repository;
    }

    @Override
    public TheatreBookingDTO createBooking(TheatreBookingDTO dto) {
        TheatreBooking booking = new TheatreBooking();
        copyToEntity(dto, booking);
        return toDTO(repository.save(booking));
    }

    @Override
    @Transactional(readOnly = true)
    public List<TheatreBookingDTO> getAllBookings() {
        return repository.findAll().stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public TheatreBookingDTO getBookingById(Integer id) {
        return toDTO(findBooking(id));
    }

    @Override
    public TheatreBookingDTO updateBooking(Integer id, TheatreBookingDTO dto) {
        TheatreBooking booking = findBooking(id);
        copyToEntity(dto, booking);
        return toDTO(repository.save(booking));
    }

    @Override
    public void cancelBooking(Integer id) {
        repository.delete(findBooking(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<TheatreBookingDTO> getBookingsByDate(LocalDate date) {
        return repository.findByShowDate(date).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<TheatreBookingDTO> getBookingsByMovie(String movieName) {
        return repository.findByMovieNameIgnoreCase(movieName).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<TheatreBookingDTO> getBookingsByCustomer(String customerName) {
        return repository.findByCustomerNameIgnoreCase(customerName).stream().map(this::toDTO).toList();
    }

    private TheatreBooking findBooking(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
    }

    private void copyToEntity(TheatreBookingDTO dto, TheatreBooking booking) {
        if (dto.getSeatsBooked() == null || dto.getSeatsBooked() <= 0)
            throw new IllegalArgumentException("Seats booked must be greater than zero");
        if (dto.getUnitPrice() == null || dto.getUnitPrice().compareTo(BigDecimal.ZERO) <= 0)
            throw new IllegalArgumentException("Unit price must be greater than zero");
        booking.setCustomerName(dto.getCustomerName().trim());
        booking.setMovieName(dto.getMovieName().trim());
        booking.setShowDate(dto.getShowDate());
        booking.setShowTime(dto.getShowTime().trim());
        booking.setSeatsBooked(dto.getSeatsBooked());
        booking.setUnitPrice(dto.getUnitPrice());
        booking.setTotalAmount(dto.getUnitPrice().multiply(BigDecimal.valueOf(dto.getSeatsBooked()))
                .setScale(2, java.math.RoundingMode.HALF_UP));
    }

    private TheatreBookingDTO toDTO(TheatreBooking b) {
        TheatreBookingDTO dto = new TheatreBookingDTO();
        dto.setBookingId(b.getBookingId());
        dto.setCustomerName(b.getCustomerName());
        dto.setMovieName(b.getMovieName());
        dto.setShowDate(b.getShowDate());
        dto.setShowTime(b.getShowTime());
        dto.setSeatsBooked(b.getSeatsBooked());
        dto.setTotalAmount(b.getTotalAmount());
        dto.setUnitPrice(b.getUnitPrice());
        return dto;
    }
}
