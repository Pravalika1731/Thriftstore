package com.thriftflip.controller;

import com.thriftflip.model.Subscription;
import com.thriftflip.repository.SubscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/subscribe")
@CrossOrigin
public class SubscriptionController {
    @Autowired
    private SubscriptionRepository repo;

    @PostMapping
    public Subscription subscribe(@RequestBody Subscription sub) {
        return repo.save(sub);
    }
}