# syntax=docker/dockerfile:1.6-labs


FROM ubuntu


ARG IP
ARG NET


RUN <<EOF
    set -e
    apt-get update -y
    apt-get install -y build-essential automake git
    git clone https://github.com/tinyproxy/tinyproxy.git tinyproxy
    cd tinyproxy/
    ./autogen.sh
    ./configure
    make
    make install
    cd ..
    rm -r tinyproxy
EOF


RUN <<EOF
    useradd -s /bin/bash tinyproxy
EOF

COPY tinyproxy.conf /etc/

RUN <<EOF
    sed -i "/Listen/s/127.0.0.1/$IP/" /etc/tinyproxy.conf
    sed -i "/Allow/s:127.0.0.1:$NET:" /etc/tinyproxy.conf
EOF


EXPOSE 9999
CMD [ "/usr/local/bin/tinyproxy", "-d", "-c", "/etc/tinyproxy.conf" ]


# vim: ts=4 sw=4 sts=4 ft=dockerfile et:
