package com.example.testPrepJava;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

public class Interview {

    public void duplicate (List<Integer> ints) {
        HashMap<Integer, List<Integer>> map = new HashMap<>();
        for (int i =0; i<ints.size(); i++) {
            if (map.containsKey(ints.get(i))){
                map.get(ints.get(i)).add(i);
            } else {
                List<Integer> l = new ArrayList<>();
                l.add(i);
                map.put(ints.get(i), l);
            }
        }
        map.forEach((k,v) -> {
            if(v.size() > 1) {
                System.out.print(k + " ");
                System.out.println(v.toString());
            }
        });
     }
}
