package org.example;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Scanner;

// Press Shift twice to open the Search Everywhere dialog and type `show whitespaces`,
// then press Enter. You can now see whitespace characters in your code.
public class Main {
    public static void main(String[] args) {
        try {
            URL url = new URL("");
            HttpURLConnection connection = (HttpURLConnection) url.openConnection();
            connection.setRequestMethod("GET");
            connection.connect();

            StringBuilder stringBuilder = new StringBuilder();
            Scanner sc = new Scanner(url.openStream());
            while (sc.hasNext()) {
                stringBuilder.append(sc.nextLine());
            }

            JSONParser parser = new JSONParser();
            JSONArray data  = (JSONArray) parser.parse(String.valueOf(stringBuilder));
            JSONObject obj = (JSONObject) data.get(0);
            obj.get("tagName");
        } catch (Exception e) {
            System.out.println(e);
        }
    }
}