cd packages;
for D in */;
    do if [ "$D" = "trezoa/" ]; then
        cd $D && yarn && yarn build; cd ..;
    else
        cd $D && yarn init:yarn; cd ..;
    fi
done
