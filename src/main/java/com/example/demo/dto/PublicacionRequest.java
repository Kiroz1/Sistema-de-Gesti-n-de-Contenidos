package com.example.demo.dto;

public class PublicacionRequest {

    private String titulo;
    private String descripcion;
    private String imagenUrl;

    public String getTitulo(){
        return titulo;
    }

    public void setTitulo(String titulo){
        this.titulo = titulo;
    }

    public String getDescipcion(){
        return descripcion;
    }

    public void setDescripcion(String descripcion){
        this.descripcion = descripcion;
    }

    public String getImagenUrl(){
        return imagenUrl;
    }

    public void setImageUrl(String imagenUrl){
        this.imagenUrl = imagenUrl;
    }
}
