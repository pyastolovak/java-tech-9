package com.example.java9.shopping;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShoppingListService {

    private final ShoppingItemRepository repository;

    public ShoppingListService(ShoppingItemRepository repository) {
        this.repository = repository;
    }

    public List<ShoppingItem> getAll() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    public ShoppingItem add(String name) {
        ShoppingItem item = new ShoppingItem(name.trim());
        return repository.save(item);
    }

    public boolean delete(long id) {
        if (!repository.existsById(id)) {
            return false;
        }
        repository.deleteById(id);
        return true;
    }

    public ShoppingItem markPurchased(long id) {
        return repository.findById(id)
                .map(item -> {
                    item.setPurchased(true);
                    return repository.save(item);
                })
                .orElse(null);
    }
}
