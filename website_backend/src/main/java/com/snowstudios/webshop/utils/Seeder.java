package com.snowstudios.webshop.utils;

import com.snowstudios.webshop.dao.ProductCategoryRepository;
import com.snowstudios.webshop.dao.ProductRepository;
import com.snowstudios.webshop.models.Product;
import com.snowstudios.webshop.models.ProductCategory;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class Seeder {

    private ProductRepository productRepository;
    private ProductCategoryRepository categoryRepository;

    public Seeder(ProductRepository productRepository, ProductCategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    @EventListener
    public void seed(ContextRefreshedEvent event) {
        ProductCategory clothing = new ProductCategory("Kleding");
        ProductCategory gear = new ProductCategory("Gear");
        ProductCategory extras = new ProductCategory("Accessoires");
        this.categoryRepository.save(clothing);
        this.categoryRepository.save(gear);
        this.categoryRepository.save(extras);

        // clothing
        Product task1 = new Product("Snowboarding broek heren", "Een witte snowboard broek met wat blauwe accenten, deze broek is ook Water en winddicht.", 89.99,clothing, "snowboard_pants.avif");
        Product task2 = new Product("snowboarding jas heren", "Een witte jas met wat blauwe accenten, deze jas is ook Water en winddicht en dus zeer geschikt voor snowboarden.", 129.99,clothing, "snowboard_jacket.avif");
        Product task3 = new Product("Snowboarding broek vrouwen", "Een blauwe snowboard broek, deze broek is ook Water en winddicht.", 89.99,clothing, "snowboardPantsWomen.avif");
        Product task4 = new Product("Snowboarding jas vrouwen", "Een blauwe jas, deze jas is ook Water en winddicht en dus zeer geschikt voor snowboarden.", 129.99,clothing, "snowboardJacketWomen.avif");
        Product task5 = new Product("Thermo shirt", "Zwart thermo shirt om je bovenlichaam warm te houden zelfs op die hele koude dagen.", 19.99,clothing, "thermoShirt.webp");
        Product task6 = new Product("Thermo broek", "Zwarte thermo broek om je benen warm te houden zelfs op die hele koude dagen.", 19.99,clothing, "thermoBroek.webp");

        // gear
        Product task7 = new Product("Oakley helm", "Grijze helm om je veilig te houden op de piste.", 109.99,gear, "snowboard_helm.jpg");
        Product task8 = new Product("Dope helm", "Witte helm om je veilig te houden op de piste.", 119.99,gear, "helmet2.avif");
        Product task9 = new Product("Skibril", "Zwarte skibril om de wind uit je ogen te houden en de zon af te weren terwijl je op de piste zit.", 99.99,gear, "goggles.avif");
        Product task10 = new Product("Magnetische Skibril", "Witte skibril met via magneten verwisselbare visor die je op elk moment kan veranderen voor de huidige condities op de berg.", 129.99,gear, "magneticGlasses.avif");
        Product task11 = new Product("Helm met visor", "Deze witte helm heeft een ingebouwde visor die je op en neer kan doen voor wanneer je hem nodig hebt.", 159.99,gear, "helmetVisor.avif");
        Product task14 = new Product("Rugbeschermer", "Zwarte Rugbeschermer om je rug te beschermen in het geval dat je valt tijdens het snowboarden.", 39.99,gear, "rugbeschermer.jpg");


        // accessiores
        Product task12 = new Product("Turtle knee pads", "Zachte groene kniebeschermers die lijken op kleine schildpadden.", 29.99,extras, "turtle_knee-pads.jpg");
        Product task13 = new Product("Balaclava", "Zwarte balaclava voor onder je helm die zorgt voor een comfortabele en warme snowboard ervaring.", 12.99,extras, "balaclava.jpg");
        Product task15 = new Product("Muts", "Beige muts voor onder je helm of om je gewoon warm te houden in de winter.", 24.59,extras, "muts.avif");
        Product task16 = new Product("Helmet cover", "Een schattige hoes voor je helm in de vorm van een turkooise pinguïn.", 23.99,extras, "helmetcover.webp");



        // top 5
        this.productRepository.save(task2);
        this.productRepository.save(task4);
        this.productRepository.save(task16);
        this.productRepository.save(task10);
        this.productRepository.save(task8);

        // the rest
        this.productRepository.save(task1);
        this.productRepository.save(task3);
        this.productRepository.save(task5);
        this.productRepository.save(task6);
        this.productRepository.save(task7);
        this.productRepository.save(task9);
        this.productRepository.save(task11);
        this.productRepository.save(task12);
        this.productRepository.save(task13);
        this.productRepository.save(task14);
        this.productRepository.save(task15);

    }
}
