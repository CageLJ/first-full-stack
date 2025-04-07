package com.snowstudios.webshop.models;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.util.List;

@Entity(name = "custom_user")
public class CustomUser {
    @Id
    @GeneratedValue
    private long id;
//    private String voornaam;
//    private String achternaam;
    private String email;
    private String password;

//    @OneToMany(mappedBy = "user")
//    @JsonManagedReference
//    private List<Order> orders;


    public CustomUser() {
    }

    public CustomUser(String email, String password) {
//        this.voornaam = voornaam;
//        this.achternaam = achternaam;
        this.email = email;
        this.password = password;

    }

//    public CustomUser(String email, String encodedPassword) {
//    }

//    public List<Order> getOrders() {
//        return orders;
//    }

//    public void setOrders(List<Order> orders) {
//        this.orders = orders;
//    }

//    public String getVoornaam() {
//        return voornaam;
//    }

//    public void setVoornaam(String voornaam) {
//        this.voornaam = voornaam;
//    }
//
//    public String getAchternaam() {
//        return achternaam;
//    }

//    public void setAchternaam(String achternaam) {
//        this.achternaam = achternaam;
//    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}