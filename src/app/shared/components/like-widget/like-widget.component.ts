import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { faThumbsUp } from '@fortawesome/free-solid-svg-icons';
import { UniqueIdService } from '../../services/unique-id/unique-id.service';

@Component({
  selector: 'like-widget',
  templateUrl: './like-widget.component.html',
  styleUrls: ['./like-widget.component.css'],
})
export class LikeWidgetComponent implements OnInit {
  @Output() public liked = new EventEmitter<void>();
  @Input() public likes: number = 0;
  @Input() public id: string = null;

  public fonts = {
    faThumbsUp,
  };

  constructor(private uniqueIdService: UniqueIdService) {}

  ngOnInit(): void {
    if (this.id) return;

    this.id = this.uniqueIdService.generateUniqueIdWithPrefix('like-widget');
  }

  public like(): void {
    this.liked.emit();
  }
}
