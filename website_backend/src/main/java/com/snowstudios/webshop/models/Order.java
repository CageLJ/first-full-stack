package com.snowstudios.webshop.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.util.List;

@Entity
@Table(name = "\"Order\"")
public class Order {
    @Id
    @GeneratedValue
    private Long id;

    private String adress;
    private String nameUser;
    private String totalprice;

    @ManyToOne(cascade = CascadeType.MERGE)
    @JsonBackReference
    private CustomUser user;

    @OneToMany(mappedBy = "order")
    @JsonManagedReference
    private List<OrderProduct> Products;

    public Order(String adress, CustomUser user, String nameUser, String totalprice, List<OrderProduct> Products) {
        this.adress = adress;
        this.user = user;
        this.nameUser = nameUser;
        this.totalprice = totalprice;
        this.Products = Products;
    }

    public Order() {
    }

    public String getTotalprice() {
        return totalprice;
    }

    public void setTotalprice(String totalprice) {
        this.totalprice = totalprice;
    }

    public String getNameUser() {
        return nameUser;
    }

    public void setNameUser(String nameUser) {
        this.nameUser = nameUser;
    }

    public String getAdress() {
        return adress;
    }

    public void setAdress(String adress) {
        this.adress = adress;
    }

    public List<OrderProduct> getProducts() {
        return Products;
    }

    public void setProducts(List<OrderProduct> products) {
        Products = products;
    }

    public CustomUser getUser() {
        return user;
    }

    public void setUser(CustomUser user) {
        this.user = user;
    }


    public void setId(Long id) {
        this.id = id;
    }

    public Long getId() {
        return id;
    }




}
