package org.example;

import java.util.*;

// Press Shift twice to open the Search Everywhere dialog and type `show whitespaces`,
// then press Enter. You can now see whitespace characters in your code.
public class Main {
    public static void main(String[] args) {
        List l = new ArrayList();
        l.add(1);
        l.add(1);
        l.add(2);
        l.add(3);

        System.out.println(deDup(l));
    }

    public static List<Integer> deDup (List<Integer> list) {
        Set<Integer> set = new HashSet<Integer>();
        list.forEach(e -> {
            if(!set.contains(e)) {
                set.add(e);
            } else {
                list.remove(e);
            }
        });
//        list.forEach(e -> set.add(e));
//        return Arrays.asList(set.toArray());
        return list;
    }

}