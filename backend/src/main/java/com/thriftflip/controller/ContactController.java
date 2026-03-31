package com.thriftflip.controller;

import com.thriftflip.model.Contact;
import com.thriftflip.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin
public class ContactController {
    @Autowired
    private ContactRepository repo;

    @PostMapping
    public Contact contact(@RequestBody Contact contact) {
        return repo.save(contact);
    }
}