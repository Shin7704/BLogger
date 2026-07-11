package com.example.controller.pub;

import com.example.dto.response.CategoryResponse;
import com.example.dto.response.CommentResponse;
import com.example.dto.response.PostResponse;
import com.example.service.CategoryService;
import com.example.service.CommentService;
import com.example.exception.ResourceNotFoundException;
import com.example.service.PostService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller công khai dùng để xem và tìm kiếm các thông tin về bài viết, danh mục, bình luận của blog.
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog
 * Phân quyền chung: Công khai (PermitAll - Không yêu cầu đăng nhập)
 */
@RestController
@RequestMapping("/api/blog")
public class PublicPostController {

    private final PostService postService;
    private final CategoryService categoryService;
    private final CommentService commentService;

    /**
     * Khởi tạo PublicPostController với các service dependency.
     *
     * @param postService dịch vụ quản lý bài viết
     * @param categoryService dịch vụ quản lý danh mục
     * @param commentService dịch vụ quản lý bình luận
     */
    public PublicPostController(PostService postService,
                                CategoryService categoryService,
                                CommentService commentService) {
        this.postService = postService;
        this.categoryService = categoryService;
        this.commentService = commentService;
    }

    /**
     * Lấy danh sách các bài viết đã được xuất bản (published).
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/posts
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @return ResponseEntity chứa danh sách các bài viết đã xuất bản (200 OK)
     */
    @GetMapping("/posts")
    public ResponseEntity<List<PostResponse>> listPublished() {
        // [Path Mapping]: GET /api/blog/posts
        // [Phân quyền]: Công khai (Public)
        // [Response Code]: 200 OK với danh sách bài viết đã xuất bản
        return ResponseEntity.ok(postService.findPublished());
    }

    /**
     * Lấy thông tin chi tiết bài viết theo ID.
     * Chỉ cho phép xem nếu bài viết đã xuất bản, ngược lại ném lỗi.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/posts/{id}
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @param id ID của bài viết cần tìm
     * @return ResponseEntity chứa thông tin bài viết (200 OK)
     * @throws ResourceNotFoundException nếu bài viết không tồn tại hoặc chưa được xuất bản (404 Not Found)
     */
    @GetMapping("/posts/{id}")
    public ResponseEntity<PostResponse> getById(@PathVariable Long id) {
        // [Path Mapping]: GET /api/blog/posts/{id}
        // [Phân quyền]: Công khai (Public)
        // [Request Parameter]: Path Variable {id} là ID của bài viết
        // [Response Code]: 200 OK nếu tìm thấy và đã xuất bản, 404 Not Found nếu không tồn tại hoặc chưa xuất bản

        PostResponse post = postService.findById(id);
        if (!post.isPublished()) {
            throw new ResourceNotFoundException("Bài viết không tồn tại hoặc chưa được xuất bản: " + id);
        }
        return ResponseEntity.ok(post);
    }

    /**
     * Tìm bài viết theo slug URL.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/posts/slug/{slug}
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @param slug chuỗi định danh duy nhất (slug) của bài viết
     * @return ResponseEntity chứa thông tin bài viết tìm thấy (200 OK)
     */
    @GetMapping("/posts/slug/{slug}")
    public ResponseEntity<PostResponse> getBySlug(@PathVariable String slug) {
        // [Path Mapping]: GET /api/blog/posts/slug/{slug}
        // [Phân quyền]: Công khai (Public)
        // [Request Parameter]: Path Variable {slug} là chuỗi định danh URL
        // [Response Code]: 200 OK với thông tin bài viết
        return ResponseEntity.ok(postService.findBySlug(slug));
    }

    /**
     * Tìm kiếm bài viết theo từ khóa tiêu đề.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/posts/search?keyword=...
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @param keyword từ khóa cần tìm kiếm trong tiêu đề bài viết
     * @return ResponseEntity chứa danh sách các bài viết khớp từ khóa (200 OK)
     */
    @GetMapping("/posts/search")
    public ResponseEntity<List<PostResponse>> search(@RequestParam String keyword) {
        // [Path Mapping]: GET /api/blog/posts/search
        // [Phân quyền]: Công khai (Public)
        // [Request Parameter]: Request Param "keyword" chứa từ khóa tìm kiếm
        // [Response Code]: 200 OK với danh sách bài viết tìm được
        return ResponseEntity.ok(postService.searchByTitle(keyword));
    }

    /**
     * Lấy danh sách bài viết theo danh mục (Category).
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/posts/category/{categoryId}
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @param categoryId ID của danh mục cần lọc bài viết
     * @return ResponseEntity chứa danh sách bài viết thuộc danh mục đó (200 OK)
     */
    @GetMapping("/posts/category/{categoryId}")
    public ResponseEntity<List<PostResponse>> byCategory(@PathVariable Long categoryId) {
        // [Path Mapping]: GET /api/blog/posts/category/{categoryId}
        // [Phân quyền]: Công khai (Public)
        // [Request Parameter]: Path Variable {categoryId}
        // [Response Code]: 200 OK với danh sách bài viết thuộc danh mục
        return ResponseEntity.ok(postService.findByCategory(categoryId));
    }

    /**
     * Lấy danh sách tất cả danh mục hiện có.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/categories
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @return ResponseEntity chứa danh sách các danh mục (200 OK)
     */
    @GetMapping("/categories")
    public ResponseEntity<List<CategoryResponse>> listCategories() {
        // [Path Mapping]: GET /api/blog/categories
        // [Phân quyền]: Công khai (Public)
        // [Response Code]: 200 OK với danh sách toàn bộ danh mục
        return ResponseEntity.ok(categoryService.findAll());
    }

    /**
     * Lấy danh sách bình luận thuộc một bài viết cụ thể.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/posts/{postId}/comments
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @param postId ID của bài viết cần lấy bình luận
     * @return ResponseEntity chứa danh sách bình luận của bài viết (200 OK)
     */
    @GetMapping("/posts/{postId}/comments")
    public ResponseEntity<List<CommentResponse>> getComments(@PathVariable Long postId) {
        // [Path Mapping]: GET /api/blog/posts/{postId}/comments
        // [Phân quyền]: Công khai (Public)
        // [Request Parameter]: Path Variable {postId}
        // [Response Code]: 200 OK với danh sách bình luận của bài viết
        return ResponseEntity.ok(commentService.findByPostId(postId));
    }
}

