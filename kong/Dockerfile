FROM kong:3.4

COPY kong.yml /usr/local/kong/kong.yml

EXPOSE 23080

CMD ["kong", "start", "-c", "/usr/local/kong/kong.yml"]