package com.example.testPrepJava;

// import org.springframework.boot.SpringApplication;
// import org.springframework.boot.autoconfigure.SpringBootApplication;
// import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;
import java.util.*;

//@EnableMongoRepositories
//@SpringBootApplication
public class TestPrepJavaApplication {

	public static ArrayList<ArrayList<Integer>> rotateMatrix (int[][] input) {
		ArrayList<ArrayList<Integer>> res = new ArrayList<ArrayList<Integer>>();
        int width = input[0].length;
        for (int i = 0; i<width; i++) {
            ArrayList<Integer> temp = new ArrayList<Integer>();
            for (int j = width-1; j>-1; j--) {
                temp.add(input[j][i]);
            }
            res.add(temp);
        }
        return res;
    }

	public static void main(String[] args) {
		int[][] val = {{1,  2,  3}, {4,  5,  6}, {7,  8,  9}};
		System.out.println(rotateMatrix(val));
		// Interview in = new Interview();
		// List<Integer> ints = new ArrayList<>();
		// ints.add(1);
		// ints.add(1);
		// ints.add(2);
		// ints.add(3);
		// ints.add(4);
		// ints.add(4);
		// in.duplicate(ints);
//		SpringApplication.run(TestPrepJavaApplication.class, args);
	}

}
