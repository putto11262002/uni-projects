FROM nginx:alpine


COPY nginx.conf /etc/nginx/nginx.conf

COPY build /usr/share/nginx/html

EXPOSE 3002

CMD ["nginx", "-g", "daemon off;"]