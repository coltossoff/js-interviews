import java.util.ArrayList;

public class PhotonTest {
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
}

// int[][] val = {{1,  2,  3}, {4,  5,  6}, {7,  8,  9}};
// System.out.println(rotateMatrix(val));


// Write a function rotate_matrix that takes an n x n matrix (a list of lists) and rotates it 90 degrees clockwise. The function should modify the matrix in place. 
// Constraints:
// The matrix is guaranteed to be square (i.e., the number of rows is equal to the number of columns).
// You are not allowed to use any third-party libraries.
// Example: Rotate to the right by 1
// Input Matrix
// 1  2  3
// 4  5  6
// 7  8  9
// Output Matrix
// 7  4  1
// 8  5  2
// 9  6  3