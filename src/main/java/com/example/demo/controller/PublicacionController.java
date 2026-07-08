package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.PublicacionRequest;
import com.example.demo.model.Publicacion;
import com.example.demo.repository.PublicacionRepository;

@RestController
@RequestMapping("/publicaciones")
@CrossOrigin(origins = "*")
public class PublicacionController {

    private final PublicacionRepository publicacionRepository;

    public PublicacionController(PublicacionRepository publicacionRepository){
        this.publicacionRepository = publicacionRepository;
    }
    
    @GetMapping
    public List<Publicacion> obtenerPublicaciones(){
        return publicacionRepository.findAll();
    }

    @PostMapping
    public Publicacion crearPublicacion(@RequestBody PublicacionRequest request){
        Publicacion publicacion = new Publicacion();

        publicacion.setTitulo(request.getTitulo());
        publicacion.setDescripcion(request.getDescipcion());
        publicacion.setImagenUrl(request.getImagenUrl());

        return publicacionRepository.save(publicacion);
    }

    @PutMapping("/{id}")
    public Publicacion actualizarPublicacion(
        @PathVariable Long id,
        @RequestBody PublicacionRequest request){

        Publicacion publicacion = publicacionRepository.findById(id).orElseThrow();
        publicacion.setTitulo(request.getTitulo());
        publicacion.setDescripcion(request.getDescipcion());
        publicacion.setImagenUrl(request.getImagenUrl());

        return publicacionRepository.save(publicacion);
        }
 
    @DeleteMapping("/{id}")
    public void eliminarPublicacion(@PathVariable Long id){
        publicacionRepository.deleteById(id);
    }
}

