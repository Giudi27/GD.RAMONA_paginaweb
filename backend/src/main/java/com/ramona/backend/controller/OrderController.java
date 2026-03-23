package com.ramona.backend.controller;

import com.ramona.backend.model.Order;
import com.ramona.backend.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping
    public List<Order> getAllOrders(@RequestParam(required = false) String status) {
        if (status != null && !status.isEmpty()) {
            return orderRepository.findByStatus(status);
        }
        return orderRepository.findAll();
    }

    @PostMapping
    public Order createOrder(@RequestBody Order order) {
        if (order.getIsReservation() != null && order.getIsReservation()) {
            order.setStatus("SEÑADO");
        } else {
            order.setStatus("PAGADO");
            order.setPaidAmount(order.getTotalAmount());
        }
        return orderRepository.save(order);
    }
    
    @PutMapping("/{id}/pay")
    public ResponseEntity<Order> payRemainingBalance(@PathVariable Long id, @RequestParam Double amount) {
        return orderRepository.findById(id).map(order -> {
            Double newPaid = order.getPaidAmount() + amount;
            order.setPaidAmount(newPaid);
            if (newPaid >= order.getTotalAmount()) {
                order.setStatus("PAGADO");
                order.setPaidAmount(order.getTotalAmount());
            }
            return ResponseEntity.ok(orderRepository.save(order));
        }).orElse(ResponseEntity.notFound().build());
    }
}
